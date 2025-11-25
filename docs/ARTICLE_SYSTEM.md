# Article Management System Documentation

## Overview

This is a modernized, markdown-driven article management system for the Help Center. It uses a scalable architecture with centralized configuration, dynamic markdown loading, modular UI components, and// Category card with first 3 articles preview
<CardMainCategory
category={category}
onClick={(categoryId) => navigateToCategory(categoryId)}
onArticleClick={(slug) => navigateToArticle(slug)}
/>essional loading states. The system is registry-free and automatically discovers articles through dynamic imports.

## Architecture

### 1. **Centralized Configuration** (`/src/constants/helpCenter.ts`)

- `CATEGORY_CONFIG`: Type-safe category definitions with icons and styling
- `MOCK_CATEGORIES`: Category data with descriptions and subcategories
- `MOCK_ARTICLES`: Featured and recent articles configuration
- Helper functions: `getCategoryTitle()`, `getCategoryIcon()`, `getCategoryColor()`

### 2. **Type Definitions** (`/src/interfaces/common/articles.interface.ts`)

- `ArticleMetadata`: Defines article frontmatter structure
- `Category`: Category structure with subcategories
- `HelpCenterArticleProps`: Props for article components
- Strong TypeScript typing throughout the system

### 3. **Dynamic Markdown Loading**

- Articles are stored as markdown files in `/src/constants/articles/`
- Frontmatter parsing using `front-matter` library
- Dynamic imports with `import()` for on-demand loading
- Professional skeleton loading with minimum 2-second delay

### 4. **Modular UI Components**

- `HelpCenterArticle`: Main article renderer with ReactMarkdown
- `CardMainCategory`: Reusable category cards
- `CardArticlePreview`: Reusable article cards
- `ListItemArticle`: Article list items
- `ListItemSearchResult`: Search result items
- `HelpCenterHome`: Landing page using modular components
- `HelpCenterCategory`: Category and subcategory views

## How to Add New Articles

### 1. Create the Markdown File

Create a new `.md` file in `/src/constants/articles/` with frontmatter:

````markdown
---
title: Your Article Title
readingTime: 5 min
difficulty: beginner|intermediate|advanced
category: category-id
tags: [tag1, tag2, tag3]
lastUpdated: 2025-01-10
related: [article-slug-1, article-slug-2]
---

# Your Article Title

Your article content here using standard markdown...

## Section Headers

- Lists and bullets
- **Bold text**
- _Italic text_
- `Code snippets`

### Code Blocks

```javascript
// Your code examples
const example = "This is a code example";
````

Images and other media can be included using standard markdown syntax.

````

### 2. Update Featured/Recent Articles (Optional)
To feature your article, add it to `MOCK_ARTICLES` in `/src/constants/helpCenter.ts`:

```typescript
export const MOCK_ARTICLES = {
  featured: [
    // ...existing articles
    {
      slug: "your-article-slug",
      title: "Your Article Title",
      overview: "Brief description of your article",
      category: "category-id" as CategoryId,
      readingTime: "5 min",
      difficulty: "beginner" as const,
      tags: ["tag1", "tag2", "tag3"],
    },
  ],
  // ...
};
````

### 3. That's It!

The article will be automatically discovered and loaded when accessed via its slug. No registration or manual configuration required.

## How to Add New Categories

### 1. Add to Category Configuration

Update `CATEGORY_CONFIG` in `/src/constants/helpCenter.ts`:

```typescript
export const CATEGORY_CONFIG = {
  // ...existing categories
  "new-category": {
    title: "New Category",
    icon: React.createElement(YourIcon), // Import from @wix/wix-ui-icons-common
    color: "premium", // or "neutral", "success", "warning", "danger"
  },
} as const;
```

### 2. Add Mock Data (Optional)

Update the helper functions in the same file to include your new category:

```typescript
function getDefaultDescription(categoryId: string): string {
  const descriptions: Record<string, string> = {
    // ...existing descriptions
    "new-category": "Description of your new category",
  };
  return descriptions[categoryId] || "Learn more about this topic";
}

function getDefaultArticleCount(categoryId: string): number {
  const counts: Record<string, number> = {
    // ...existing counts
    "new-category": 5,
  };
  return counts[categoryId] || 0;
}
```

### 3. Add Subcategories (Optional)

Add subcategories in the `getDefaultSubcategories` function:

```typescript
function getDefaultSubcategories(categoryId: string) {
  const subcategories: Record<string, Array<{...}>> = {
    // ...existing subcategories
    "new-category": [
      {
        id: "subcategory-1",
        title: "Subcategory One",
        description: "Description",
        articleCount: 3,
      },
    ],
  };
  return subcategories[categoryId] || [];
}
```

## Key Features

### 1. **Markdown-Driven Content**

- Articles written in standard markdown with frontmatter
- Dynamic import and loading of markdown files
- No manual registration required
- Front-matter parsing for metadata

### 2. **Professional Loading Experience**

- Skeleton loading states using Wix Design System
- Minimum 2-second loading delay for professional feel
- Smooth transitions between states
- Error handling with fallback content

### 3. **Modular Component Architecture**

- Reusable UI components for consistency
- Type-safe props and interfaces
- Easy to extend and customize
- Professional card-based layouts

### 4. **Centralized Configuration**

- Single source of truth for categories and styling
- Type-safe category definitions
- Helper functions for consistent data access
- Easy to maintain and update

### 5. **Advanced Modular Markdown Parser**

- **Custom Modular Parser**: Lightweight, modular markdown parser system (`/src/dashboard/utils/markdown/`)
- **Wix Design System Compliance**: Follows Storybook best practices for Heading, Text, and List components
- **Zero External Dependencies**: No `react-markdown`, `remark-gfm`, or other heavy libraries
- **Semantic HTML**: Proper heading hierarchy (h1-h6), accessible list structures, semantic tags
- **Smart Link Handling**: TextButton-based links with internal/external navigation detection
- **Nested List Support**: Full recursive support for nested ordered/unordered lists at any depth
- **Professional Typography**: Correct text weights, sizes, and spacing following design system

### 6. **Category Organization**

- Hierarchical structure: Category → Subcategory → Article
- Dynamic article counting
- Color-coded categories with icons
- Flexible subcategory support
- **Article Preview**: Each category card shows the first 3 articles with direct access
- **Smart Badge System**: Shows remaining article count (e.g., "+2 articles" if 5 total and 3 shown)

### 7. **Smart Article Navigation**

- **Related Articles**: Clickable related article links in article footers
- **Internal Link Detection**: Automatically detects and handles internal article links
- **Cross-Reference Navigation**: Seamless navigation between related content
- **Context Preservation**: Maintains category context when navigating between articles

## Best Practices Implemented

### 1. **Modern Architecture**

- Registry-free, discovery-based system
- Separation of content and presentation
- Markdown-driven content strategy
- Type-safe development experience

### 2. **Performance & UX**

- Lazy loading of articles
- Professional skeleton loading states
- Modular component architecture
- Efficient bundle splitting

### 3. **Developer Experience**

- No manual registration steps
- Hot reloading of markdown content
- Strong TypeScript integration
- Reusable component library

### 4. **Content Management**

- Standard markdown formatting
- Frontmatter metadata system
- Flexible categorization
- Version control friendly

## Usage Examples

### Basic Article Loading

```typescript
// HelpCenterArticle component automatically loads markdown
<HelpCenterArticle
  articleSlug="what-is-ai-packshots"
  onNavigateBack={() => {
    /* handle back navigation */
  }}
  onNavigateToArticle={(slug) => {
    /* handle related article navigation */
  }}
/>
```

### Using Modular Components

```typescript
import { CardMainCategory, CardArticle, ListItemArticle } from './components/HelpCenter';

// Category card
<CardMainCategory
  category={category}
  onClick={(categoryId) => navigateToCategory(categoryId)}
/>

// Article card
<CardArticle
  article={article}
  onClick={(slug) => navigateToArticle(slug)}
/>

// Article list item
<ListItemArticle
  article={article}
  onClick={(slug) => navigateToArticle(slug)}
/>
```

### Accessing Category Data

```typescript
import {
  CATEGORY_CONFIG,
  getCategoryTitle,
  getCategoryIcon,
} from "../constants/helpCenter";

// Get category information
const categoryTitle = getCategoryTitle("quick-start");
const categoryIcon = getCategoryIcon("quick-start");

// Access all categories
const allCategories = Object.keys(CATEGORY_CONFIG);
```

### Article Frontmatter Example

```markdown
---
title: "Getting Started with AI Packshots"
readingTime: "5 min"
difficulty: "beginner"
category: "quick-start"
tags: ["introduction", "tutorial", "basics"]
lastUpdated: "2025-01-10"
related: ["advanced-techniques", "troubleshooting-guide"]
---

# Getting Started with AI Packshots

Your article content here...

## Linking to Other Articles

You can link to other articles using relative links:

- [What is AI Packshots?](what-is-ai-packshots) - Internal article link
- [Advanced Techniques](advanced-techniques) - Another internal link
- [External Resource](https://example.com) - External link

The system automatically detects internal article links and handles navigation properly.
```

### Internal Article Links

The system automatically handles internal article navigation. In your markdown content, you can reference other articles using:

```markdown
Check out our [Getting Started Guide](first-ai-packshots) for basics.
For advanced users, see [Pro Tips](best-prompts) section.
```

Internal links are detected when they:

- Don't start with `http`, `mailto:`, or `tel:`
- Don't contain file extensions
- Are simple slug-based references

## Supported Markdown Syntax

The modular markdown parser (`/src/dashboard/utils/markdown/`) supports comprehensive markdown syntax with full Wix Design System integration:

### Headers
```markdown
# Large Header (Heading size="extraLarge" as="h1")
## Medium Header (Heading size="large" as="h2")  
### Small Header (Heading size="medium" as="h3")
#### Smaller Header (Heading size="small" as="h4")
##### Extra Small Header (Heading size="tiny" as="h5")
###### Tiny Header (Heading size="extraTiny" as="h6")
```

### Text Formatting
```markdown
**Bold text** - Text weight="bold" tagName="strong"
*Italic text* - Text tagName="em"
`inline code` - Text tagName="code" with monospace styling
```

### Lists (with full nesting + multi-line + blockquote support)
```markdown
- Simple bullet point
- **Bold item with continuation**  
  _Italic description on next line_
- Multi-line item with formatting:  
  This continues on the next line
  - Nested sub-item
    - Deep nesting supported
- `Code` with **mixed** _formatting_

1. Numbered list item
2. **Multi-line ordered item**  
   Continuation text here
3. Type a prompt like:
   > place the bottle on a marble countertop with soft natural light
4. Another item with blockquote:
   > elegant minimalist background
   > vintage wooden table setting
```

### Links
```markdown
[Internal Article](article-slug) - TextButton with onNavigateToArticle
[External Link](https://example.com) - TextButton with window.open
[Email Link](mailto:user@example.com) - External link handling
```

### Code Blocks
````markdown
```javascript
// Language syntax highlighting support
const example = "Styled with proper spacing and contrast";
```

```
Plain code blocks without language specification
Also supported with consistent styling
````

### Blockquotes
```markdown
> This is a blockquote
> With multiple lines
> Styled with brand colors and proper spacing
```

### Images
```markdown
![Alt text](image-url) - Responsive images with max-width constraints
```

### Dividers
```markdown
---
or
***
```

### Paragraphs
Simple text paragraphs are automatically wrapped in `<Text size="medium" weight="thin">` components with proper spacing.

```

## Component Structure

### Core Components

```

src/dashboard/components/common/
├── HelpCenter/
│   ├── HelpCenter.tsx             # Main container with navigation state
│   ├── HelpCenterHome.tsx         # Landing page with categories
│   ├── HelpCenterCategory.tsx     # Category and subcategory views
│   ├── HelpCenterArticle.tsx      # Article renderer with modular parser
│   ├── CardMainCategory.tsx       # Category cards for home page
│   ├── CardArticle.tsx            # Article cards (featured/recent)
│   ├── ListItemArticle.tsx        # Article list items
│   └── ListItemSearchResult.tsx   # Search result items
└── utils/
    └── markdown/                   # Modular markdown parser system
        ├── parser.tsx              # Main parser orchestrator
        ├── blockParser.tsx         # Block-level element renderers
        ├── inlineParser.tsx        # Inline element renderers
        ├── types.ts                # TypeScript interfaces
        ├── index.ts                # Module exports
        └── README.md               # Parser documentation

```

### Data Flow

```
1. helpCenter.ts (config) → Components (UI)
2. markdown files → HelpCenterArticle → Modular Parser → Wix Components
3. User interaction → Navigation state → Component re-render
4. Internal links → Context routing → Navigation update
```

### Parser Flow

```
Markdown content → parser.tsx (orchestrator)
                ↓
   Block elements → blockParser.tsx → Wix Components
   Inline elements → inlineParser.tsx → Text with styling
                ↓
   Rendered React tree with full accessibility
```

## File Organization

### Required Files

- `/src/constants/helpCenter.ts` - Central configuration
- `/src/constants/articles/*.md` - Markdown article files
- `/src/interfaces/common/articles.interface.ts` - Type definitions
- `/src/dashboard/utils/markdown/` - Modular markdown parser system
  - `parser.tsx` - Main parser orchestrator
  - `blockParser.tsx` - Block-level element renderers
  - `inlineParser.tsx` - Inline element renderers
  - `types.ts` - TypeScript interfaces
  - `index.ts` - Module exports
  - `README.md` - Parser documentation
- Component files listed above

### Article Files Structure

```

src/constants/articles/
├── what-is-ai-packshots.md
├── first-ai-packshots.md
├── best-prompts.md
├── enhance-mode-guide.md
└── troubleshooting-tips.md

````

## Dependencies

### Required Packages

```json
{
  "front-matter": "^4.0.2"
}
```

**Note**: The system now uses a lightweight custom **modular** markdown parser instead of heavy external libraries (`react-markdown`, `remark-gfm`, `rehype-*`), resulting in:
- **Smaller bundle size** (removed ~200kb+ of dependencies)
- **Better performance** (optimized, single-pass parsing)
- **More predictable styling** (direct Wix Design System integration)
- **Enhanced accessibility** (semantic HTML tags, proper heading hierarchy)
- **Full nesting support** (recursive lists at any depth)
- **Smart navigation** (context-aware internal link handling)

### Wix Design System

- Uses `@wix/design-system` components
- Icons from `@wix/wix-ui-icons-common`
- Skeleton components for loading states

## Future Enhancements

### Planned Features

1. **Enhanced Search**: Full-text search with fuzzy matching and highlighting
2. **Article Analytics**: Track view counts and popular articles
3. **Content Validation**: Automated markdown linting and frontmatter validation
4. **Internationalization**: Multi-language support with localized content
5. **SEO Optimization**: Meta tags, structured data, and social sharing

### Technical Improvements

1. **Caching Strategy**: Implement article caching for better performance
2. **Image Optimization**: Automatic image compression and lazy loading
3. **Progressive Loading**: Incremental content loading for large articles
4. **Offline Support**: Service worker for offline article reading
5. **Advanced Components**: Interactive code examples and embedded demos

### Content Management

1. **CMS Integration**: Connect to headless CMS for non-technical editing
2. **Version Control**: Article versioning and revision history
3. **Collaboration**: Multi-author support with review workflows
4. **Automated Publishing**: CI/CD integration for content deployment

## Migration Guide

### From Legacy Registry System

If migrating from the old registry-based system:

1. **Remove old files**:

   - Delete `/src/constants/articles/registry.ts`
   - Remove old navigation hooks
   - Clean up legacy type definitions

2. **Update imports**:

   ```typescript
   // Old
   import { getArticlesByCategory } from "../constants/articles/registry";

   // New
   import { MOCK_ARTICLES, getCategoryTitle } from "../constants/helpCenter";
   ```

3. **Migrate articles**:

   - Convert registry entries to markdown files with frontmatter
   - Update article paths and slugs
   - Test dynamic loading functionality

4. **Update components**:
   - Replace registry calls with direct markdown loading
   - Use new modular components
   - Update navigation logic

This modernized system provides a solid foundation for scalable content management with excellent developer experience and user interface design.

### Markdown Parser Architecture

The modular parser system follows separation of concerns:

- **`parser.tsx`**: Main orchestrator that processes markdown line by line
- **`blockParser.tsx`**: Handles headings, lists, code blocks, blockquotes, images, dividers
- **`inlineParser.tsx`**: Handles bold, italic, inline code, and links within text
- **`types.ts`**: TypeScript interfaces for parser options and context
- **`README.md`**: Comprehensive documentation with examples and best practices

### Parser Features

- **Recursive List Handling**: Full support for nested lists at any depth
- **Semantic HTML**: Proper heading hierarchy and accessible markup
- **Wix Design System Compliance**: Follows Storybook best practices
- **Context-Aware**: Smart link detection and navigation handling
- **Performance Optimized**: No external dependencies, minimal processing
- **Type Safe**: Full TypeScript support with interfaces

### Using the Modular Markdown Parser

The parser is designed to be context-aware and easily extensible:

```typescript
import { parseMarkdownContent, InlineMarkdownContext } from '../utils/markdown';

// Create navigation context for internal link handling
const markdownContext: InlineMarkdownContext = {
  onNavigateToArticle: (slug: string) => handleNavigation(slug),
  isInternalArticleLink: (href: string) => !href.startsWith('http'),
  extractArticleSlug: (href: string) => href.replace(/^\//, ''),
};

// Parse markdown content with context
const elements = parseMarkdownContent(markdownContent, markdownContext);

// Render parsed elements
return <Box direction="vertical">{elements}</Box>;
```

### Parser Configuration

The parser accepts optional configuration for customization:

```typescript
interface MarkdownParserOptions {
  maxImageWidth?: string;
  codeBlockTheme?: string; 
  enableSyntaxHighlighting?: boolean;
}

const options: MarkdownParserOptions = {
  maxImageWidth: "100%",
  codeBlockTheme: "light",
  enableSyntaxHighlighting: false,
};

const elements = parseMarkdownContent(content, context, options);
```

## Debugging and Error Handling

### Article Loading Issues

The system provides comprehensive error handling for article loading:

```typescript
// HelpCenterArticle handles errors gracefully
if (error || !meta) {
  return (
    <Box direction="vertical" gap={2}>
      <Text secondary>{error || "Article not found"}</Text>
      <TextButton prefixIcon={<Icons.ArrowLeft />} onClick={onNavigateBack}>
        Go Back
      </TextButton>
    </Box>
  );
}
```

### Markdown Parser Debugging

Enable debugging in the parser by checking console output:

```typescript
// The parser provides detailed logging for development
console.log("Parsing markdown line:", line);
console.log("Detected element type:", elementType);
```

### Common Issues and Solutions

1. **Article not loading**: Check that the markdown file exists in `/src/constants/articles/`
2. **Frontmatter parsing errors**: Ensure YAML frontmatter is properly formatted
3. **Internal links not working**: Verify link format matches article slug exactly
4. **List rendering issues**: Check for proper indentation (2 spaces per level)
5. **Heading hierarchy problems**: Use sequential heading levels (h1 → h2 → h3)

### Performance Monitoring

The system includes performance optimizations:

- Minimum 2-second loading delay for professional UX
- Dynamic imports for on-demand article loading  
- Skeleton loading states during content fetch
- Modular parser for efficient rendering

## Quick Reference

### Adding a New Article
1. Create `article-slug.md` in `/src/constants/articles/`
2. Add frontmatter with required fields (title, readingTime)
3. Write content in markdown
4. Article is automatically available at `/article-slug`

### Adding a New Category  
1. Update `CATEGORY_CONFIG` in `/src/constants/helpCenter.ts`
2. Add to helper functions (description, count, subcategories)
3. Category automatically appears in UI

### Markdown Parser Features
- ✅ Headings (h1-h6) with semantic HTML
- ✅ Lists (ordered/unordered, nested to any depth, multi-line support)
- ✅ Blockquotes (standalone + within list items)
- ✅ Text formatting (bold, italic, inline code)
- ✅ Links (internal article navigation + external)
- ✅ Code blocks with styling
- ✅ Images (responsive, max-width)
- ✅ Dividers (--- or ***)
- ✅ Paragraphs with proper spacing
- ✅ Multi-line list items with mixed formatting

### Navigation Flow
```
Home → Category → Article
     ↘️ Search → Article
     ↘️ Featured → Article
     ↘️ Recent → Article
```

All navigation preserves context and enables proper back navigation.
