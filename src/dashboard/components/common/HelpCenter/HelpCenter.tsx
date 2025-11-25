import React, { useState, useEffect } from "react";
import { Box, Breadcrumbs, Divider } from "@wix/design-system";
import HelpCenterHome from "./HelpCenterHome";
import HelpCenterCategoryFixed from "./HelpCenterCategory";
import HelpCenterArticle from "./HelpCenterArticle";
import {
  getCategoryTitle,
  ALL_ARTICLES,
} from "../../../../constants/helpCenter";
import {
  NavigationState,
  BreadcrumbItem,
  HelpCenterProps,
} from "../../../../interfaces/common/articles.interface";

export default function HelpCenter({
  initialCategoryId,
  initialArticleSlug,
  onClose,
}: HelpCenterProps) {
  // Simplified state management for now
  const [navigationState, setNavigationState] = useState<NavigationState>({
    view: "home",
  });

  // Effect to handle initial navigation based on props
  useEffect(() => {
    if (initialArticleSlug) {
      // Find the article to get its category
      const article = ALL_ARTICLES.find(a => a.slug === initialArticleSlug);
      setNavigationState({
        view: "article",
        currentArticle: initialArticleSlug,
        currentCategory: article?.category || initialCategoryId,
      });
    } else if (initialCategoryId) {
      setNavigationState({
        view: "category",
        currentCategory: initialCategoryId,
      });
    }
  }, [initialArticleSlug, initialCategoryId]);

  // Helper function to get article title by slug
  const getArticleTitle = (slug: string): string => {
    const article = ALL_ARTICLES.find((article) => article.slug === slug);
    return article
      ? article.title
      : slug
          .replace(/-/g, " ")
          .replace(/\b\w/g, (l: string) => l.toUpperCase());
  };

  // Simple breadcrumbs based on current state
  const breadcrumbs: BreadcrumbItem[] = [
    { id: "home", value: "Home", link: "" },
  ];

  // Add category breadcrumb if in category view
  if (navigationState.view === "category" && navigationState.currentCategory) {
    breadcrumbs.push({
      id: navigationState.currentCategory,
      value: getCategoryTitle(navigationState.currentCategory),
      link: "",
    });
  }

  // Add article breadcrumb if in article view
  if (navigationState.view === "article" && navigationState.currentArticle) {
    // If we have a current category, add it first before the article
    if (navigationState.currentCategory) {
      breadcrumbs.push({
        id: navigationState.currentCategory,
        value: getCategoryTitle(navigationState.currentCategory),
        link: "",
      });
    }

    breadcrumbs.push({
      id: navigationState.currentArticle,
      value: getArticleTitle(navigationState.currentArticle),
      link: "",
    });
  }

  const renderContent = () => {
    console.log("🚀 ~ renderContent ~ navigationState:", navigationState.view);
    switch (navigationState.view) {
      case "category":
        return (
          <HelpCenterCategoryFixed
            categoryId={navigationState.currentCategory!}
            subcategoryId={navigationState.currentSubcategory}
            onNavigateToArticle={(articleSlug: string) => {
              // console.log("Navigating to article:", articleSlug);
              setNavigationState({
                view: "article",
                currentCategory: navigationState.currentCategory, // Preserve category
                currentSubcategory: navigationState.currentSubcategory, // Preserve subcategory if any
                currentArticle: articleSlug,
              });
            }}
          />
        );
      case "article":
        return (
          <HelpCenterArticle
            articleSlug={navigationState.currentArticle!}
            onNavigateBack={() => {
              // Go back to the category if we have one
              if (navigationState.currentCategory) {
                setNavigationState({
                  view: "category",
                  currentCategory: navigationState.currentCategory,
                  currentSubcategory: navigationState.currentSubcategory,
                });
              } else {
                setNavigationState({ view: "home" });
              }
            }}
            onNavigateToArticle={(articleSlug: string) => {
              console.log("Navigating to related article:", articleSlug);
              setNavigationState({
                view: "article",
                currentCategory: navigationState.currentCategory, // Preserve category context
                currentSubcategory: navigationState.currentSubcategory, // Preserve subcategory context
                currentArticle: articleSlug,
              });
            }}
          />
        );
      default:
        return (
          <HelpCenterHome
            onNavigateToCategory={(categoryId: string) => {
              console.log("Navigating to category:", categoryId);
              setNavigationState({
                view: "category",
                currentCategory: categoryId,
              });
            }}
            onNavigateToArticle={(articleSlug: string, categoryId?: string) => {
              console.log(
                "Navigating to article:",
                articleSlug,
                "from category:",
                categoryId
              );
              setNavigationState({
                view: "article",
                currentArticle: articleSlug,
                currentCategory: categoryId, // Preserve category if provided
              });
            }}
          />
        );
    }
  };

  const handleBreadcrumbClick = (breadcrumbId: string | number) => {
    console.log("Breadcrumb clicked:", breadcrumbId);
    if (breadcrumbId === "home") {
      setNavigationState({ view: "home" });
    } else if (typeof breadcrumbId === "string") {
      // If it's a category ID, navigate to that category
      const categoryIds = [
        "quick-start",
        "use-cases",
        "how-to-guides",
        "pro-tips",
        "troubleshooting",
        "contact-support",
      ];
      if (categoryIds.includes(breadcrumbId)) {
        setNavigationState({
          view: "category",
          currentCategory: breadcrumbId,
        });
      }
    }
  };

  return (
    <Box direction="vertical" height="100%" width="100%" backgroundColor="D80">
      {breadcrumbs.length > 1 && (
        <>
          <Box width="100%" padding="SP2">
            <Breadcrumbs
              theme="onWhiteBackground"
              items={breadcrumbs.map((crumb: BreadcrumbItem) => ({
                id: crumb.id,
                value: crumb.value,
                link: crumb.link,
              }))}
              activeId={breadcrumbs[breadcrumbs.length - 1]?.id}
              size="small"
              onClick={(breadcrumbItem) => {
                handleBreadcrumbClick(breadcrumbItem.id);
              }}
            />
          </Box>
          <Divider />
        </>
      )}

      <Box
        overflow="auto"
        height="100%"
        direction="vertical"
        gap={0}
        align="center"
      >
        {renderContent()}
      </Box>
    </Box>
  );
}
