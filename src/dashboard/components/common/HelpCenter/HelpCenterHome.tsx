import React, { useState, useMemo, useCallback } from "react";
import {
  Box,
  Heading,
  Text,
  Divider,
  Badge,
  Search,
  Layout,
  Cell,
  TextButton,
} from "@wix/design-system";
import {
  MOCK_CATEGORIES,
  MOCK_ARTICLES,
  ALL_ARTICLES,
} from "../../../../constants/helpCenter";
import {
  HelpCenterHomeProps,
  Article,
} from "../../../../interfaces/common/articles.interface";
import ListItemSearchResult from "./ListItemSearchResult";
import CardMainCategory from "./CardMainCategory";
import CardArticlePreview from "./CardArticlePreview";

// All data now comes from centralized constants

export default function HelpCenterHome({
  onNavigateToCategory,
  onNavigateToArticle,
}: HelpCenterHomeProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleCategoryClick = (categoryId: string) => {
    console.log("Navigate to category:", categoryId);
    onNavigateToCategory?.(categoryId);
  };

  const handleArticleClick = (article: Article) => {
    console.log(
      "Navigate to article:",
      article.slug,
      "from category:",
      article.category
    );
    onNavigateToArticle?.(article.slug, article.category);
  };

  const handleArticleClickBySlug = (slug: string) => {
    console.log("Navigate to article by slug:", slug);
    onNavigateToArticle?.(slug);
  };

  // Enhanced search functionality with better scoring
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase().trim();
    const allArticles = [...ALL_ARTICLES];

    return allArticles
      .map((article) => {
        let score = 0;
        const titleLower = article.title.toLowerCase();
        const overviewLower = article.overview.toLowerCase();
        const tagsLower = article.tags.map((tag) => tag.toLowerCase());

        // Exact title match gets highest score
        if (titleLower === query) score += 100;
        // Title starts with query gets high score
        else if (titleLower.startsWith(query)) score += 80;
        // Title contains query gets medium score
        else if (titleLower.includes(query)) score += 60;

        // Overview matches
        if (overviewLower.includes(query)) score += 30;

        // Tag matches
        const exactTagMatch = tagsLower.find((tag) => tag === query);
        if (exactTagMatch) score += 70;
        else {
          const partialTagMatch = tagsLower.find((tag) => tag.includes(query));
          if (partialTagMatch) score += 40;
        }

        // Category name match
        if (article.category.toLowerCase().includes(query)) score += 20;

        return { article, score };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ article }) => article);
  }, [searchQuery]);

  const handleSearch = useCallback((value: string) => {
    setSearchQuery(value);
    if (value.trim()) {
      setIsSearching(true);
      // Simulate search delay for better UX
      setTimeout(() => setIsSearching(false), 300);
    } else {
      setIsSearching(false);
    }
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchQuery("");
    setIsSearching(false);
  }, []);

  const getCategoryTitle = (categoryId: string) => {
    return (
      MOCK_CATEGORIES.find((cat) => cat.id === categoryId)?.title || categoryId
    );
  };

  return (
    <Box
      backgroundColor="D80"
      padding="SP8"
      direction="vertical"
      width="100%"
      gap="SP10"
      align="center"
    >
      {/* Hero Section */}
      <Box
        textAlign="center"
        padding="SP8"
        borderRadius={24}
        backgroundColor="#f6f7f9"
        gap="SP2"
        align="center"
        direction="vertical"
        width="100%"
      >
        <Box direction="vertical" gap="SP1">
          <Heading size="extraLarge">
            How can we help with AI Packshots?
          </Heading>
          <Text size="medium" secondary>
            Master AI-powered product photography with guides, tips, and
            tutorials.
          </Text>
        </Box>

        <Box width="400px" marginTop="SP3">
          <Search
            size="large"
            border="round"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onClear={handleClearSearch}
            placeholder="Search for articles, guides, or topics..."
            status={isSearching ? "loading" : undefined}
            debounceMs={300}
            clearButton
          />
        </Box>
      </Box>

      {/* Search Results */}
      {searchQuery.trim() && searchResults.length > 0 && (
        <Box
          width="100%"
          maxWidth="800px"
          direction="vertical"
          gap="SP3"
          height="100%"
        >
          <Box direction="vertical" gap="SP1">
            <Text weight="bold" size="medium" skin="disabled">
              <Box
                style={{
                  fontSize: "18px",
                  lineHeight: "24px",
                }}
                color="D40"
              >
                Search Results ({searchResults.length})
              </Box>
            </Text>
          </Box>
          <Layout gap={0}>
            {searchResults
              .slice(0, 10) // Show more results
              .map((article: Article, index: number) => (
                <Cell key={article.slug}>
                  <ListItemSearchResult
                    article={article}
                    onClick={(slug: string) => {
                      const foundArticle = searchResults.find(
                        (a) => a.slug === slug
                      );
                      if (foundArticle) {
                        handleArticleClick(foundArticle);
                      }
                    }}
                    hideDivider={
                      index === searchResults.slice(0, 10).length - 1
                    }
                  />
                </Cell>
              ))}
          </Layout>
          {searchResults.length > 10 && (
            <Box textAlign="center" paddingTop="SP2">
              <Text size="small" secondary>
                Showing 10 of {searchResults.length} results
              </Text>
            </Box>
          )}
        </Box>
      )}

      {/* No search results */}
      {searchQuery.trim() && searchResults.length === 0 && !isSearching && (
        <Box
          width="100%"
          maxWidth="900px"
          textAlign="center"
          gap={"SP4"}
          padding={"SP6"}
          align="center"
          direction="vertical"
        >
          <Box gap={"SP1"} direction="vertical" align="center">
            <Text secondary>No articles found for "{searchQuery}".</Text>
            <Text size="small" secondary>
              Try different keywords, check spelling, or browse categories
              below.
            </Text>
          </Box>
          <TextButton size="small" onClick={handleClearSearch}>
            Clear search and browse all articles
          </TextButton>
        </Box>
      )}

      {/* Categories - only show when not searching */}
      {!searchQuery.trim() && (
        <Box width="100%" maxWidth="1000px" direction="vertical" gap="SP4">
          <Heading size="large">Browse by Category</Heading>
          <Layout>
            {MOCK_CATEGORIES.map((category) => (
              <Cell span={4} key={category.id}>
                <CardMainCategory
                  category={category}
                  onClick={handleCategoryClick}
                  onArticleClick={handleArticleClickBySlug}
                />
              </Cell>
            ))}
          </Layout>
        </Box>
      )}

      {/* Featured Articles - only show when not searching */}
      {/* {!searchQuery.trim() && MOCK_ARTICLES.featured.length > 0 && (
        <Box width="100%" maxWidth="1000px" direction="vertical" gap="SP4">
          <Heading size="large">Featured Articles</Heading>
          <Layout>
            {MOCK_ARTICLES.featured.map((article) => (
              <Cell span={4} key={article.slug}>
                <CardArticlePreview
                  article={article}
                  onClick={handleArticleClick}
                />
              </Cell>
            ))}
          </Layout>
        </Box>
      )} */}

      {/* Recently Updated - only show when not searching */}
      {/* {!searchQuery.trim() && MOCK_ARTICLES.recent.length > 0 && (
        <Box width="100%" maxWidth="1000px" direction="vertical" gap="SP4">
          <Box verticalAlign="middle" gap="SP1">
            <Heading size="large">Recently Updated</Heading>
            <Box marginLeft="SP1" color="D40" inline verticalAlign="middle">
              <Badge skin="success" size="small">
                New
              </Badge>
            </Box>
          </Box>

          <Layout>
            {MOCK_ARTICLES.recent.map((article) => (
              <Cell span={4} key={article.slug}>
                <CardArticlePreview
                  article={article}
                  onClick={handleArticleClick}
                />
              </Cell>
            ))}
          </Layout>
        </Box>
      )} */}

      {/* Quick Stats - only show when not searching */}
      {/* {!searchQuery.trim() && (
        <Box width="100%" maxWidth="1000px" direction="vertical" gap="SP4">
          <Divider />
          <Layout gap="SP4">
            <Cell span={3}>
              <Text>
                <Box fontWeight="700" inline paddingRight={1}>
                  {ALL_ARTICLES.length}
                </Box>
                Total Articles
              </Text>
            </Cell>
            <Cell span={3}>
              <Text>
                <Box fontWeight="700" inline paddingRight={1}>
                  {MOCK_CATEGORIES.length}
                </Box>
                Categories
              </Text>
            </Cell>
            <Cell span={3}>
              <Text>
                <Box fontWeight="700" inline paddingRight={1}>
                  {MOCK_CATEGORIES.reduce(
                    (acc: number, cat) =>
                      acc + (cat.subcategories?.length || 0),
                    0
                  )}
                </Box>
                Topics
              </Text>
            </Cell>
            <Cell span={3}>
              <Text>
                <Box fontWeight="700" inline paddingRight={1}>
                  {MOCK_ARTICLES.featured.length}
                </Box>
                Featured Guides
              </Text>
            </Cell>
          </Layout>
        </Box>
      )} */}
    </Box>
  );
}
