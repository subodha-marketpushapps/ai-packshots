import React from "react";
import { Play, PhotoCamera, Settings, Help } from "@wix/wix-ui-icons-common";

// Category configuration
export const CATEGORY_CONFIG = {
  "quick-start": {
    title: "Quick Start",
    icon: React.createElement(Play),
    color: "premium",
  },
  "use-cases": {
    title: "Packshots Studio",
    icon: React.createElement(PhotoCamera),
    color: "neutral",
  },
  "how-to-guides": {
    title: "AI Editing",
    icon: React.createElement(Play),
    color: "success",
  },
  "pro-tips": {
    title: "Prompt Tips",
    icon: React.createElement(Play),
    color: "warning",
  },
  troubleshooting: {
    title: "Troubleshooting",
    icon: React.createElement(Settings),
    color: "danger",
  },
  "contact-support": {
    title: "Support",
    icon: React.createElement(Help),
    color: "neutral",
  },
} as const;

export type CategoryId = keyof typeof CATEGORY_CONFIG;

// Helper functions
export const getCategoryTitle = (categoryId: string): string => {
  return CATEGORY_CONFIG[categoryId as CategoryId]?.title || categoryId;
};

export const getCategoryIcon = (categoryId: string): React.ReactNode => {
  return (
    CATEGORY_CONFIG[categoryId as CategoryId]?.icon || React.createElement(Play)
  );
};

export const getCategoryColor = (categoryId: string): string => {
  return CATEGORY_CONFIG[categoryId as CategoryId]?.color || "neutral";
};

// Mock data for development - this would be replaced with real data fetching
export const MOCK_CATEGORIES = Object.entries(CATEGORY_CONFIG).map(
  ([id, config]) => ({
    id,
    title: config.title,
    description: getDefaultDescription(id),
    icon: config.icon,
    articleCount: getDefaultArticleCount(id),
    subcategories: getDefaultSubcategories(id),
  })
);

function getDefaultDescription(categoryId: string): string {
  const descriptions: Record<string, string> = {
    "quick-start": "Get up and running with AI Packshots",
    "use-cases": "Discover various AI editing applications",
    "how-to-guides": "Step-by-step AI editing tutorials",
    "pro-tips": "Advanced AI prompting techniques",
    troubleshooting: "Common AI editing issues and fixes",
    "contact-support": "Get help from our AI experts",
  };
  return descriptions[categoryId] || "Learn more about this topic";
}

function getDefaultArticleCount(categoryId: string): number {
  const counts: Record<string, number> = {
    "quick-start": 6, // Core onboarding articles
    "use-cases": 5, // Packshots Studio use examples
    "how-to-guides": 7, // AI Editing features and flows
    "pro-tips": 4, // Prompting techniques
    troubleshooting: 3, // Known issues and fixes
    "contact-support": 1, // One article linking to support
  };
  return counts[categoryId] || 0;
}

function getDefaultSubcategories(categoryId: string) {
  const subcategories: Record<
    string,
    Array<{
      id: string;
      title: string;
      description: string;
      articleCount: number;
    }>
  > = {
    "quick-start": [
      {
        id: "basics",
        title: "Basics",
        description: "Fundamental concepts",
        articleCount: 5,
      },
      {
        id: "tutorials",
        title: "Tutorials",
        description: "Step-by-step guides",
        articleCount: 7,
      },
    ],
    "use-cases": [
      {
        id: "photography",
        title: "Photography",
        description: "Photo use cases",
        articleCount: 8,
      },
      {
        id: "ecommerce",
        title: "E-commerce",
        description: "Business applications",
        articleCount: 10,
      },
    ],
    "how-to-guides": [
      {
        id: "editing",
        title: "Editing Features",
        description: "Learn editing tools",
        articleCount: 20,
      },
      {
        id: "workflows",
        title: "Workflows",
        description: "Complete workflows",
        articleCount: 15,
      },
    ],
    "pro-tips": [
      {
        id: "prompting",
        title: "Advanced Prompting",
        description: "Master prompting",
        articleCount: 12,
      },
      {
        id: "optimization",
        title: "Optimization",
        description: "Optimize workflow",
        articleCount: 10,
      },
    ],
    troubleshooting: [
      {
        id: "common-issues",
        title: "Common Issues",
        description: "Frequent problems",
        articleCount: 10,
      },
      {
        id: "performance",
        title: "Performance",
        description: "Speed optimization",
        articleCount: 8,
      },
    ],
    "contact-support": [],
  };
  return subcategories[categoryId] || [];
}

// Helper function to get articles by slugs from ALL_ARTICLES
const getArticlesBySlugs = (slugs: string[]) => {
  return slugs
    .map((slug) => ALL_ARTICLES.find((article) => article.slug === slug))
    .filter((article): article is NonNullable<typeof article> => article !== undefined);
};

// Mock articles data - using slug-based filtering from ALL_ARTICLES
export const MOCK_ARTICLES = {
  get featured() {
    return getArticlesBySlugs([
      "what-is-ai-packshots",
      "first-ai-packshots",
      "best-prompts",
    ]);
  },
  get recent() {
    return getArticlesBySlugs([
      "using-enhance-mode",
      "fixing-common-image-issues",
      "faq-ai-packshots-users",
    ]);
  },
};

// All articles organized by category
export const ALL_ARTICLES = [
  // Quick Start articles
  {
    slug: "what-is-ai-packshots",
    title: "What is AI Packshots?",
    overview:
      "Learn what AI Packshots does and how it transforms your product images.",
    category: "quick-start" as CategoryId,
    readingTime: "3 min",
    difficulty: "beginner" as const,
    tags: ["overview", "introduction", "features"],
    lastUpdated: "2025-07-12",
    related: ["first-ai-packshot", "creating-ai-packshots"],
  },
  {
    slug: "first-ai-packshot",
    title: "Creating Your First AI Packshot",
    overview: "A step-by-step guide to creating your first AI Packshot.",
    category: "quick-start" as CategoryId,
    readingTime: "5 min",
    difficulty: "beginner" as const,
    tags: ["tutorial", "beginner", "getting-started"],
    lastUpdated: "2025-07-12",
    related: ["what-is-ai-packshots", "best-prompts"],
  },
  {
    slug: "getting-started-with-the-packshots-studio",
    title: "Getting Started with the Packshots Studio",
    overview:
      "Learn how to navigate the Packshots Studio interface, select images, write prompts, and preview AI results.",
    category: "quick-start" as CategoryId,
    readingTime: "4 min",
    difficulty: "beginner" as const,
    tags: ["studio", "editor", "interface", "basics"],
    lastUpdated: "2025-07-12",
    related: [
      "creating-your-first-ai-packshot",
      "how-to-use-enhance-mode",
      "how-to-use-edit-mode",
    ],
  },
  {
    slug: "image-quality-settings",
    title: "Image Quality & Resolution Settings",
    overview:
      "Learn how to adjust aspect ratio, enable HD upscale, and generate high-resolution images in Packshots Studio.",
    category: "quick-start" as CategoryId,
    readingTime: "3 min",
    difficulty: "beginner" as const,
    tags: ["quality", "resolution", "hd", "upscale", "settings"],
  },

  //  Packshots Studio articles
  {
    slug: "using-enhance-mode",
    title: "Using Enhance Mode for Quick Results",
    overview:
      "A beginner-friendly guide to creating beautiful AI-enhanced backgrounds with Enhance Mode.",
    category: "use-cases" as CategoryId,
    readingTime: "4 min",
    difficulty: "beginner" as const,
    tags: ["enhance", "background", "packshots", "quick-start"],
  },
  {
    slug: "exploring-editing-tools",
    title: "Exploring Editing Tools in the Studio",
    overview:
      "Learn how to use Edit Mode in Packshots Studio to fine-tune your AI-generated product images with precision.",
    category: "use-cases" as CategoryId,
    readingTime: "5 min",
    difficulty: "intermediate" as const,
    tags: ["edit-mode", "refine", "studio", "image-editing"],
  },
  {
    slug: "creating-consistent-product-images",
    title: "Creating Consistent Product Images Across Your Catalog",
    overview:
      "Use Copy Edits to apply the same look across your products and maintain a consistent catalog style.",
    category: "use-cases" as CategoryId,
    readingTime: "6 min",
    difficulty: "intermediate" as const,
    tags: ["consistency", "copy-edits", "batch-editing", "branding"],
  },

  // AI Editing articles
  {
    slug: "how-to-write-effective-prompts",
    title: "How to Write Effective AI Prompts",
    overview:
      "Best practices for writing clear and concise prompts to get the best results from AI Packshots.",
    category: "how-to-guides" as CategoryId,
    readingTime: "4 min",
    difficulty: "beginner" as const,
    tags: ["prompts", "edit-mode", "enhance-mode", "prompt-writing"],
  },
  {
    slug: "understanding-regenerate-mode",
    title: "Understanding Regenerate Mode",
    overview:
      "How to generate multiple versions of your image using the same prompt.",
    category: "how-to-guides" as CategoryId,
    readingTime: "4 min",
    difficulty: "beginner" as const,
    tags: ["regenerate", "prompt", "variation", "image-editing"],
  },
  {
    slug: "using-edit-mode",
    title: "Using Edit Mode for Fine-Tuning",
    overview:
      "How to make detailed adjustments to AI-generated images using prompt-based edits.",
    category: "how-to-guides" as CategoryId,
    readingTime: "4 min",
    difficulty: "intermediate" as const,
    tags: ["edit-mode", "fine-tuning", "image-editing", "prompt"],
  },
  {
    slug: "best-prompts",
    title: "Best Prompts for Product Photography",
    overview:
      "Prompt examples tailored to different product types like clothing, beauty, home goods and more.",
    category: "how-to-guides" as CategoryId,
    readingTime: "5 min",
    difficulty: "beginner" as const,
    tags: ["prompts", "examples", "product-types"],
  },

  // Pro Tips articles
  {
    slug: "advanced-prompting-techniques",
    title: "Advanced Prompting Techniques",
    overview:
      "Tips for crafting detailed prompts that yield the most accurate and visually appealing AI-generated results.",
    category: "pro-tips" as CategoryId,
    readingTime: "5 min",
    difficulty: "advanced" as const,
    tags: ["prompting", "techniques", "ai-prompts", "advanced"],
  },
  {
    slug: "using-descriptive-words",
    title: "Using Descriptive Words for Better Results",
    overview:
      "How specific adjectives (lighting, mood, style) can improve your generated images.",
    category: "pro-tips" as CategoryId,
    readingTime: "4 min",
    difficulty: "beginner" as const,
    tags: ["prompts", "adjectives", "visual-style", "prompt-tips"],
  },
  {
    slug: "optimizing-prompts-product-types",
    title: "Optimizing Prompts for Specific Product Types",
    overview:
      "Tailoring prompts to different industries like fashion, beauty, furniture, and electronics.",
    category: "pro-tips" as CategoryId,
    readingTime: "5 min",
    difficulty: "intermediate" as const,
    tags: ["prompts", "product-types", "customization", "ai-visuals"],
  },

  // Troubleshooting articles
  {
    slug: "why-image-not-showing",
    title: "Why Isn’t My Image Showing on My Live Site?",
    overview:
      "Common reasons why AI-generated images might not appear on your store after publishing.",
    category: "troubleshooting" as CategoryId,
    readingTime: "3 min",
    difficulty: "beginner" as const,
    tags: ["publishing", "image-display", "wix-store"],
  },
  {
    slug: "fixing-common-image-issues",
    title: "Fixing Common Image Issues",
    overview:
      "Solutions for blurry images, incorrect backgrounds, and other common problems with AI Packshots results.",
    category: "troubleshooting" as CategoryId,
    readingTime: "4 min",
    difficulty: "beginner" as const,
    tags: ["image-quality", "backgrounds", "ai-results", "troubleshooting"],
  },
  {
    slug: "ai-packshots-running-slowly",
    title: "What to Do if AI Packshots is Running Slowly",
    overview:
      "Troubleshooting tips for when image generation or app performance feels slow.",
    category: "troubleshooting" as CategoryId,
    readingTime: "3 min",
    difficulty: "beginner" as const,
    tags: ["performance", "speed", "loading", "slow-processing"],
  },
  {
    slug: "understanding-image-credits",
    title: "Understanding Image Credits and Limits",
    overview:
      "How the image credit system works, how to manage usage, and what happens when credits run out.",
    category: "troubleshooting" as CategoryId,
    readingTime: "3 min",
    difficulty: "beginner" as const,
    tags: ["credits", "limits", "usage", "billing"],
  },

  // Contact Support articles
  {
    slug: "how-to-get-support",
    title: "How to Get Support from AI Packshots",
    overview:
      "Information on how to contact customer support and get help with technical issues.",
    category: "contact-support" as CategoryId,
    readingTime: "2 min",
    difficulty: "beginner" as const,
    tags: ["support", "help", "troubleshooting", "contact"],
  },
  {
    slug: "faq-ai-packshots-users",
    title: "FAQ for AI Packshots Users",
    overview:
      "Quick answers to the most frequently asked questions about using the AI Packshots app.",
    category: "contact-support" as CategoryId,
    readingTime: "4 min",
    difficulty: "beginner" as const,
    tags: ["faq", "questions", "support", "getting-started"],
  },
];

// Helper function to get articles by category
export const getArticlesByCategory = (categoryId: string) => {
  return ALL_ARTICLES.filter((article) => article.category === categoryId);
};

// Helper function to get first N articles by category
export const getFirstArticlesByCategory = (
  categoryId: string,
  count: number = 3
) => {
  return getArticlesByCategory(categoryId).slice(0, count);
};
