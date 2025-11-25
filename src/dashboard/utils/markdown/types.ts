/**
 * Types for the Wix Design System compliant markdown parser
 */

export interface MarkdownParserOptions {
  maxImageWidth?: string;
  enableNestedLists?: boolean;
  codeBlockTheme?: 'light' | 'dark';
}

export interface ListBuildResult {
  items: React.ReactNode[];
  endIndex: number;
}

export interface InlineMarkdownContext {
  onNavigateToArticle?: (slug: string) => void;
  isInternalArticleLink: (href: string) => boolean;
  extractArticleSlug: (href: string) => string;
}
