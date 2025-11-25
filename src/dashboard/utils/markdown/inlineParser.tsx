import React from "react";
import { Text, TextButton, Box } from "@wix/design-system";
import { InlineMarkdownContext } from "./types";

/**
 * Formats text content with bold, italic, and inline code following Wix Design System patterns
 * Enhanced to handle mixed formatting (bold + italic combinations)
 */
export const formatTextContent = (text: string, key: number): React.ReactNode => {
  // Handle inline code first (`code`) to avoid conflicts with other formatting
  if (text.includes("`") && !text.includes("```")) {
    const codeRegex = /(`[^`]+`)/g;
    const parts = text.split(codeRegex);
    return (
      <span key={key}>
        {parts.map((part, idx) =>
          part.startsWith("`") && part.endsWith("`") ? (
            <Text
              key={idx}
              tagName="code"
              style={{
                backgroundColor: "#f6f8fa",
                border: "1px solid #e1e4e8",
                padding: "2px 6px",
                borderRadius: "4px",
                fontFamily: "SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace",
                fontSize: "85%",
                fontWeight: "normal"
              }}
            >
              {part.slice(1, -1)}
            </Text>
          ) : (
            formatTextWithBoldItalic(part, idx)
          )
        )}
      </span>
    );
  }
  
  return formatTextWithBoldItalic(text, key);
};

/**
 * Handles bold and italic formatting, including mixed cases
 */
const formatTextWithBoldItalic = (text: string, key: number): React.ReactNode => {
  // Handle bold (**text**) and italic (_text_ or *text*) in the same text
  // Use a more sophisticated approach to handle overlapping patterns
  
  const tokens: Array<{type: 'text' | 'bold' | 'italic', content: string}> = [];
  let currentPos = 0;
  
  // Find all formatting markers
  const markers: Array<{pos: number, type: 'bold' | 'italic', marker: string}> = [];
  
  // Find bold markers (**)
  const boldRegex = /\*\*([^*]+)\*\*/g;
  let boldMatch;
  while ((boldMatch = boldRegex.exec(text)) !== null) {
    markers.push({pos: boldMatch.index, type: 'bold', marker: boldMatch[0]});
  }
  
  // Find italic markers (_ or single *)
  const italicRegex = /(?<!\*)(\*(?!\*)([^*]+)\*(?!\*)|_([^_]+)_)(?!\*)/g;
  let italicMatch;
  while ((italicMatch = italicRegex.exec(text)) !== null) {
    markers.push({pos: italicMatch.index, type: 'italic', marker: italicMatch[0]});
  }
  
  // Sort markers by position
  markers.sort((a, b) => a.pos - b.pos);
  
  // Process markers and build tokens
  for (const marker of markers) {
    // Add text before the marker
    if (marker.pos > currentPos) {
      const beforeText = text.substring(currentPos, marker.pos);
      if (beforeText.trim()) {
        tokens.push({type: 'text', content: beforeText});
      }
    }
    
    // Add the formatted text
    if (marker.type === 'bold') {
      const content = marker.marker.slice(2, -2); // Remove **
      tokens.push({type: 'bold', content});
    } else if (marker.type === 'italic') {
      const content = marker.marker.startsWith('_') 
        ? marker.marker.slice(1, -1) // Remove _
        : marker.marker.slice(1, -1); // Remove *
      tokens.push({type: 'italic', content});
    }
    
    currentPos = marker.pos + marker.marker.length;
  }
  
  // Add remaining text
  if (currentPos < text.length) {
    const remainingText = text.substring(currentPos);
    if (remainingText.trim()) {
      tokens.push({type: 'text', content: remainingText});
    }
  }
  
  // If no markers found, return plain text
  if (tokens.length === 0) {
    return text;
  }
  
  // Render tokens
  return (
    <span key={key}>
      {tokens.map((token, idx) => {
        switch (token.type) {
          case 'bold':
            return (
              <Text key={idx} weight="bold" tagName="strong">
                {token.content}
              </Text>
            );
          case 'italic':
            return (
              <Text key={idx} tagName="em" style={{ fontStyle: 'italic' }}>
                {token.content}
              </Text>
            );
          default:
            return token.content;
        }
      })}
    </span>
  );
};

/**
 * Parses inline markdown (bold, italic, links, code) following Wix Design System patterns
 * Now supports multiline content with proper line break handling
 */
export const parseInlineMarkdown = (
  text: string, 
  context: InlineMarkdownContext
): React.ReactNode => {
  // First, split by line breaks to handle multiline content
  const lines = text.split('\n');
  
  if (lines.length > 1) {
    // Handle multiline content
    return (
      <span>
        {lines.map((line, lineIndex) => (
          <React.Fragment key={`line-${lineIndex}`}>
            {lineIndex > 0 && <br />}
            {parseInlineMarkdownSingleLine(line.trim(), context)}
          </React.Fragment>
        ))}
      </span>
    );
  }
  
  // Single line content
  return parseInlineMarkdownSingleLine(text, context);
};

/**
 * Parses inline markdown for a single line of text
 * Now handles blockquotes within list items
 */
const parseInlineMarkdownSingleLine = (
  text: string, 
  context: InlineMarkdownContext
): React.ReactNode => {
  // Handle blockquotes first (> text)
  if (text.trim().startsWith("> ")) {
    const quoteContent = text.trim().substring(2); // Remove "> "
    return (
      <Box
        marginTop="SP1"
        marginLeft="SP2"
        padding="0 12px 0 14px"
        style={{
          borderLeft: "3px solid #229954",
          borderRadius: "1px",
          backgroundColor: "#f8f9fa",
        }}
      >
        <Text size="small" style={{ fontStyle: 'italic' }}>
          {parseInlineMarkdownContent(quoteContent, context)}
        </Text>
      </Box>
    );
  }

  return parseInlineMarkdownContent(text, context);
};

/**
 * Parses inline markdown content (links, bold, italic, code)
 */
const parseInlineMarkdownContent = (
  text: string, 
  context: InlineMarkdownContext
): React.ReactNode => {
  // Handle links first [text](url)
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  const elements: React.ReactNode[] = [];
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    // Add text before the link
    if (match.index > lastIndex) {
      const beforeText = text.substring(lastIndex, match.index);
      elements.push(formatTextContent(beforeText, elements.length));
    }

    // Add the link with proper styling following design system patterns
    const linkText = match[1];
    const linkHref = match[2];

    elements.push(
      <TextButton
        key={`link-${elements.length}`}
        underline="always"
        size="small"
        onClick={() => {
          if (context.isInternalArticleLink(linkHref)) {
            const articleSlug = context.extractArticleSlug(linkHref);
            if (context.onNavigateToArticle) {
              context.onNavigateToArticle(articleSlug);
            }
          } else {
            window.open(linkHref, "_blank", "noopener,noreferrer");
          }
        }}
      >
        {linkText}
      </TextButton>
    );

    lastIndex = linkRegex.lastIndex;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    const remainingText = text.substring(lastIndex);
    elements.push(formatTextContent(remainingText, elements.length));
  }

  return elements.length > 0 ? elements : text;
};
