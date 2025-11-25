import React from "react";
import { 
  renderHeading, 
  renderCodeBlock, 
  renderBlockquote, 
  renderImage, 
  renderList, 
  renderDivider, 
  renderParagraph 
} from "./blockParser";
import { MarkdownParserOptions, InlineMarkdownContext } from "./types";

/**
 * Enhanced markdown parser following Wix Design System best practices:
 * - Headings: h1-h6 with proper semantic tags and size mapping (extraLarge to extraTiny)
 * - Text: Uses appropriate weight (thin for paragraphs, bold for emphasis) and size (medium default)
 * - Lists: Text component wrapping standard HTML <ul>/<ol> tags with proper listStyle
 * - Code: Enhanced contrast and typography using system fonts
 * - Blockquotes: Styled with brand colors and proper spacing
 * - Links: Uses TextButton for consistency
 * - Accessibility: Semantic HTML tags, proper contrast ratios, logical heading structure
 */
export const parseMarkdownContent = (
  markdown: string,
  context: InlineMarkdownContext,
  options?: MarkdownParserOptions
): React.ReactNode[] => {
  const lines = markdown.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Skip empty lines (add spacing handled by margin in other elements)
    if (!trimmed) {
      i++;
      continue;
    }

    // Divider (--- or ***)
    if (trimmed === "---" || trimmed === "***") {
      elements.push(renderDivider(i));
      i++;
      continue;
    }

    // Headings (h1-h6)
    const headingMatch = /^(#{1,6})\s+(.*)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      elements.push(renderHeading(level, text, i));
      i++;
      continue;
    }

    // Code block
    if (trimmed.startsWith("```")) {
      const result = renderCodeBlock(lines, i, options);
      elements.push(result.element);
      i = result.endIndex;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith("> ")) {
      const result = renderBlockquote(lines, i, context);
      elements.push(result.element);
      i = result.endIndex;
      continue;
    }

    // Image
    const imageMatch = /^!\[([^\]]*)\]\(([^)]+)\)/.exec(trimmed);
    if (imageMatch) {
      const alt = imageMatch[1];
      const src = imageMatch[2];
      elements.push(renderImage(alt, src, i, options));
      i++;
      continue;
    }

    // Lists (ordered and unordered with nesting support)
    if (/^([-*]|\d+\.) /.test(trimmed)) {
      const result = renderList(lines, i, context);
      elements.push(result.element);
      i = result.endIndex;
      continue;
    }

    // Paragraph (default)
    elements.push(renderParagraph(trimmed, i, context));
    i++;
  }
  
  return elements;
};
