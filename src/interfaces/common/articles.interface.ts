// Core article and category types
export interface Article {
  slug: string;
  title: string;
  overview: string;
  category: string;
  readingTime: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];
  lastUpdated?: string;
  related?: string[];
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  articleCount: number;
  subcategories?: Subcategory[];
}

export interface Subcategory {
  id: string;
  title: string;
  description: string;
  articleCount: number;
}

// Navigation types
export interface NavigationState {
  view: "home" | "category" | "article";
  currentCategory?: string;
  currentSubcategory?: string;
  currentArticle?: string;
}

export interface BreadcrumbItem {
  id: string | number;
  value: string;
  link: string;
}

// Component prop types
export interface HelpCenterProps {
  initialCategoryId?: string;
  initialArticleSlug?: string;
  onClose?: () => void;
}

export interface HelpCenterHomeProps {
  onNavigateToCategory?: (categoryId: string) => void;
  onNavigateToArticle?: (articleSlug: string, categoryId?: string) => void;
}

export interface HelpCenterCategoryProps {
  categoryId: string;
  subcategoryId?: string;
  onNavigateToArticle?: (articleSlug: string) => void;
}

export interface HelpCenterArticleProps {
  articleSlug: string;
  onNavigateBack?: () => void;
  onNavigateToArticle?: (articleSlug: string) => void;
}
