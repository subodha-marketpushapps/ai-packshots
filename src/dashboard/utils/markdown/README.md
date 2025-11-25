# Wix Design System Markdown Parser

A lightweight, modular markdown parser built specifically for the Wix Design System. Provides clean, accessible, and visually consistent rendering following Wix DS guidelines.

## Features

- **🎨 Wix Design System Compliant**: All components follow Wix DS best practices
- **♿ Accessibility First**: Semantic HTML, proper contrast ratios, logical heading structure
- **📱 Responsive**: Responsive images and proper spacing
- **🔗 Smart Links**: Internal/external link detection with proper navigation
- **📋 Advanced Lists**: Nested lists support (ordered/unordered)
- **💻 Code Highlighting**: Enhanced syntax highlighting with proper fonts
- **📝 Rich Content**: Headings, paragraphs, blockquotes, dividers, images

## Architecture

```
src/dashboard/utils/markdown/
├── index.ts           # Main export file
├── types.ts           # TypeScript interfaces
├── parser.tsx         # Main parser orchestrator
├── blockParser.tsx    # Block-level element renderers
└── inlineParser.tsx   # Inline element parsers
```

## Usage

```tsx
import { parseMarkdownContent, InlineMarkdownContext } from "../../../utils/markdown";

const markdownContext: InlineMarkdownContext = {
  onNavigateToArticle: (slug) => navigate(slug),
  isInternalArticleLink: (href) => !href.startsWith("http"),
  extractArticleSlug: (href) => href.replace("/", ""),
};

const elements = parseMarkdownContent(markdownText, markdownContext);
```

## Supported Markdown

### Headings
```markdown
# H1 - Page Title (extraLarge)
## H2 - Section Title (large)
### H3 - Subsection (medium)
#### H4 - Page Section (small)
##### H5 - Card Section (tiny)
###### H6 - Caption (extraTiny)
```

### Text Formatting
```markdown
**Bold text** - Uses weight="bold"
*Italic text* - Uses semantic <em>
`Inline code` - Monospace with proper styling
```

### Lists
```markdown
- Unordered list
  - Nested item
  - Another nested
- Back to main

1. Ordered list
   1. Nested numbered
   2. Another number
2. Back to main
```

### Code Blocks
```markdown
\`\`\`javascript
function example() {
  return "Enhanced styling";
}
\`\`\`
```

### Blockquotes
```markdown
> This is a blockquote with Wix brand styling
> Multiple lines are supported
```

### Links
```markdown
[External Link](https://example.com) - Opens in new tab
[Internal Article](article-slug) - Navigates internally
```

### Images
```markdown
![Alt text](image-url) - Responsive with max-width
```

### Dividers
```markdown
---
or
***
```

### Multi-line List Items

The parser supports complex list items with multiple lines and mixed formatting:

```markdown
- **Showcase your product in realistic scenes**  
  _e.g. clothing worn by AI models, a child playing with a toy, a chair placed in a modern room_
- **Another item with description**  
  This continues on the next line with regular text
  
- Items can have empty lines and still continue
  
- **Mixed formatting** with `inline code`, [links](url), and _emphasis_
```

Features:
- **Line break support**: Use two spaces at line end or natural line breaks
- **Continuation lines**: Indented lines automatically become part of the list item
- **Mixed formatting**: Bold, italic, links, and inline code within list items
- **Nested lists**: Multi-line items can contain nested lists
- **Smart detection**: Automatically detects continuation vs new list items

### Blockquotes in List Items

The parser supports blockquotes as part of list items, perfect for showing example prompts or quotes:

```markdown
1. Type a prompt like:
   > place the bottle on a marble countertop with soft natural light
2. Try these variations:
   > elegant minimalist background  
   > vintage wooden table setting
   > modern lifestyle scene
```

Features:
- **Embedded blockquotes**: Blockquotes within list items are properly styled
- **Indented content**: Automatically detected as part of the list item
- **Visual distinction**: Styled with left border, background, and italic text
- **Proper spacing**: Maintains list structure while highlighting quoted content

## Design System Mapping

| Element | Wix Component | Properties |
|---------|---------------|------------|
| Headings | `<Heading>` | Proper size + semantic `as` prop |
| Paragraphs | `<Text>` | `size="medium" weight="thin"` |
| Lists | `<Text>` wrapping `<ul>/<ol>` | `listStyle="circle"` for bullets |
| Links | `<TextButton>` | `underline="always" size="small"` |
| Code | `<Text>` | Monospace fonts, proper styling |
| Bold | `<Text>` | `weight="bold" tagName="strong"` |
| Italic | `<Text>` | `tagName="em"` with italic style |

## Options

```tsx
interface MarkdownParserOptions {
  maxImageWidth?: string;        // Default: '100%'
  enableNestedLists?: boolean;   // Default: true
  codeBlockTheme?: 'light' | 'dark'; // Default: 'light'
}
```

## Benefits of Modular Architecture

### 1. **Maintainability**
- Clear separation of concerns
- Easy to modify individual renderers
- Type-safe interfaces

### 2. **Reusability**
- Can use individual parsers in other components
- Export specific functionality as needed
- Consistent rendering across the app

### 3. **Extensibility**
- Easy to add new markdown features
- Simple to customize rendering
- Plugin-like architecture

### 4. **Performance**
- Tree-shakable exports
- Optimized for React rendering
- Minimal re-renders

### 5. **Testing**
- Individual functions can be unit tested
- Mock contexts easily
- Isolated functionality

## Migration from Inline Parser

**Before:**
```tsx
// 300+ lines of parsing logic in component
const parseMarkdownContent = (markdown: string) => {
  // Complex nested logic...
}
```

**After:**
```tsx
// Clean, focused component
import { parseMarkdownContent } from "../../../utils/markdown";

const elements = parseMarkdownContent(content, markdownContext);
```

## Future Enhancements

- [ ] Tables support
- [ ] Custom container blocks
- [ ] Math equation rendering
- [ ] Mermaid diagram support
- [ ] Custom syntax highlighting themes
- [ ] Performance optimizations with React.memo

This modular approach provides a solid foundation for rich markdown content while maintaining the high standards of the Wix Design System.
