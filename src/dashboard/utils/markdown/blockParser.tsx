import React from "react";
import { Box, Text, Heading, Divider, Image } from "@wix/design-system";
import { parseInlineMarkdown } from "./inlineParser";
import {
  MarkdownParserOptions,
  ListBuildResult,
  InlineMarkdownContext,
} from "./types";

/**
 * Builds nested list items recursively following Wix Design System patterns
 * Now supports multi-line list items with continuation lines
 */
export const buildListItems = (
  lines: string[],
  startIndex: number,
  context: InlineMarkdownContext
): ListBuildResult => {
  const items: React.ReactNode[] = [];
  let j = startIndex;
  let baseIndent = -1;

  while (j < lines.length) {
    const l = lines[j];
    const match = /^([ \t]*)([-*]|\d+\.) (.*)$/.exec(l);
    if (!match) break;

    const indent = match[1].length;
    let content = match[3];
    const isNestedOrdered = /^\d+\./.test(match[2]);

    // Set base indent from first item
    if (baseIndent === -1) {
      baseIndent = indent;
    }

    // If indent is less than base, we're done with this level
    if (indent < baseIndent) {
      break;
    }

    // If indent is greater than base, we have a nested list
    if (indent > baseIndent) {
      // Look ahead to collect all nested items
      const nestedResult = buildListItems(lines, j, context);
      const nestedItems = nestedResult.items;
      j = nestedResult.endIndex;

      // Add nested list to the previous item
      if (items.length > 0) {
        const lastIndex = items.length - 1;
        const lastItem = items[lastIndex];
        items[lastIndex] = React.cloneElement(lastItem as React.ReactElement, {
          children: [
            (lastItem as React.ReactElement).props.children,
            isNestedOrdered ? (
              <ol key={`nested-ol-${j}`}>{nestedItems}</ol>
            ) : (
              <ul key={`nested-ul-${j}`}>{nestedItems}</ul>
            ),
          ],
        });
      }
      continue;
    }

    // Move to the next line to check for continuation lines
    j++;

    // Collect continuation lines for this list item
    const continuationLines: string[] = [];
    while (j < lines.length) {
      const nextLine = lines[j];
      
      // Check if this is a continuation line:
      // - Must be indented more than the list marker
      // - OR be a line that starts with whitespace and doesn't start a new list item
      // - OR be an empty line followed by an indented line
      const nextLineMatch = /^([ \t]*)([-*]|\d+\.) (.*)$/.exec(nextLine);
      const nextLineIndent = nextLine.match(/^[ \t]*/)?.[0].length || 0;
      
      // If it's a new list item at the same or lesser indentation, stop
      if (nextLineMatch && nextLineIndent <= baseIndent) {
        break;
      }
      
      // If it's a new list item at greater indentation, it's a nested list, stop
      if (nextLineMatch && nextLineIndent > baseIndent) {
        break;
      }
      
      // If it's an empty line, check if the next line is a continuation
      if (nextLine.trim() === "") {
        // Look ahead to see if there's an indented line
        if (j + 1 < lines.length) {
          const lineAfterEmpty = lines[j + 1];
          const lineAfterEmptyIndent = lineAfterEmpty.match(/^[ \t]*/)?.[0].length || 0;
          const lineAfterEmptyMatch = /^([ \t]*)([-*]|\d+\.) (.*)$/.exec(lineAfterEmpty);
          
          // If the line after empty is indented more than base and not a new list item, include both lines
          if (!lineAfterEmptyMatch && lineAfterEmptyIndent > baseIndent && lineAfterEmpty.trim()) {
            continuationLines.push(""); // Add the empty line
            j++;
            continue;
          }
        }
        break; // Empty line that doesn't lead to continuation
      }
      
      // If it's an indented line that's not a new list item, it's a continuation
      if (nextLineIndent > baseIndent && !nextLineMatch && nextLine.trim()) {
        // Check if it's a blockquote within the list item
        const trimmedNextLine = nextLine.trim();
        if (trimmedNextLine.startsWith("> ")) {
          // Keep the blockquote marker for proper rendering
          continuationLines.push(trimmedNextLine);
        } else {
          // Regular continuation line
          continuationLines.push(trimmedNextLine);
        }
        j++;
        continue;
      }
      
      // Otherwise, we've reached the end of this list item
      break;
    }

    // Combine the main content with continuation lines
    const fullContent = continuationLines.length > 0 
      ? content + "\n" + continuationLines.join("\n")
      : content;

    // Same level item
    items.push(
      <li key={`li-${j}`}>{parseInlineMarkdown(fullContent, context)}</li>
    );
  }

  return { items, endIndex: j };
};

/**
 * Renders lists according to Wix Design System patterns
 */
export const renderList = (
  lines: string[],
  startIndex: number,
  context: InlineMarkdownContext
): { element: React.ReactNode; endIndex: number } => {
  const trimmed = lines[startIndex].trim();
  const isOrderedList = /^\d+\./.test(trimmed);

  const result = buildListItems(lines, startIndex, context);
  const listItems = result.items;
  const endIndex = result.endIndex;

  const element = (
    <Box key={`list-${startIndex}`} marginTop="SP1">
      <Text listStyle={isOrderedList ? undefined : "circle"}>
        {isOrderedList ? <ol>{listItems}</ol> : <ul>{listItems}</ul>}
      </Text>
    </Box>
  );

  return { element, endIndex };
};

/**
 * Renders headings with proper Wix Design System sizing and semantics
 */
export const renderHeading = (
  level: number,
  text: string,
  lineIndex: number
): React.ReactNode => {
  let size: any = "medium";
  let as: any = `h${level}`;

  // Map heading levels to Wix Design System sizes and use cases:
  // h1 (extraLarge): Page Title
  // h2 (large): Modal title, main sections
  // h3 (medium): Card title, subsections
  // h4 (small): Page section title
  // h5 (tiny): Card section title
  // h6 (extraTiny): Caption
  if (level === 1) size = "extraLarge";
  else if (level === 2) size = "large";
  else if (level === 3) size = "medium";
  else if (level === 4) size = "small";
  else if (level === 5) size = "tiny";
  else if (level === 6) size = "extraTiny";

  return (
    <Box
      key={`heading-${lineIndex}`}
      marginTop={level === 1 ? "0" : level === 2 ? "0" : "SP4"}
      marginBottom={level <= 2 ? "SP2" : "SP1"}
    >
      <Heading size={size} as={as}>
        {text}
      </Heading>
    </Box>
  );
};

/**
 * Renders code blocks with enhanced styling
 */
export const renderCodeBlock = (
  lines: string[],
  startIndex: number,
  options?: MarkdownParserOptions
): { element: React.ReactNode; endIndex: number } => {
  const codeLines: string[] = [];
  const lang = lines[startIndex].replace("```", "").trim();
  let i = startIndex + 1;

  while (i < lines.length && !lines[i].trim().startsWith("```")) {
    codeLines.push(lines[i]);
    i++;
  }
  i++; // Skip closing ```

  const element = (
    <Box
      key={`code-${startIndex}`}
      marginTop="SP4"
      marginBottom="SP4"
      padding="SP4"
      style={{
        backgroundColor: "#f6f8fa",
        border: "1px solid #e1e4e8",
        borderRadius: "6px",
        fontFamily:
          "SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace",
        fontSize: "14px",
        lineHeight: "1.45",
        overflow: "auto",
      }}
    >
      <Text
        as="pre"
        style={{
          margin: 0,
          fontFamily: "inherit",
          fontSize: "inherit",
          lineHeight: "inherit",
        }}
      >
        {codeLines.join("\n")}
      </Text>
    </Box>
  );

  return { element, endIndex: i };
};

/**
 * Renders blockquotes with Wix brand styling
 */
export const renderBlockquote = (
  lines: string[],
  startIndex: number,
  context: InlineMarkdownContext
): { element: React.ReactNode; endIndex: number } => {
  let quoteLines = [lines[startIndex].trim().substring(2)];
  let j = startIndex + 1;

  while (j < lines.length && lines[j].trim().startsWith("> ")) {
    quoteLines.push(lines[j].trim().substring(2));
    j++;
  }

  const element = (
    <Box
      key={`blockquote-${startIndex}`}
      marginTop="SP2"
      padding="0 12px 0 14px"
      style={{
        borderLeft: "3px solid #229954",
        borderRadius: "1px",
      }}
    >
      <Text>{parseInlineMarkdown(quoteLines.join(" "), context)}</Text>
    </Box>
  );

  return { element, endIndex: j };
};

/**
 * Renders images with responsive sizing
 */
export const renderImage = (
  alt: string,
  src: string,
  lineIndex: number,
  options?: MarkdownParserOptions
): React.ReactNode => {
  return (
    <Box key={`img-${lineIndex}`} marginTop="SP2">
      <Image
        src={src}
        alt={alt}
        width={options?.maxImageWidth || "100%"}
        style={{ maxWidth: "100%" }}
      />
    </Box>
  );
};

/**
 * Renders dividers
 */
export const renderDivider = (lineIndex: number): React.ReactNode => {
  return (
    <Box
      key={`divider-${lineIndex}`}
      marginTop="SP8"
      marginBottom="SP8"
      opacity={0.5}
    >
      <Divider />
    </Box>
  );
};

/**
 * Renders paragraphs with proper Text component styling
 */
export const renderParagraph = (
  text: string,
  lineIndex: number,
  context: InlineMarkdownContext
): React.ReactNode => {
  return (
    <Box key={lineIndex} marginTop="SP1">
      <Text>{parseInlineMarkdown(text, context)}</Text>
    </Box>
  );
};
