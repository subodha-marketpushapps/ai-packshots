import React from "react";
import { Box, Cell, Heading, Layout, Text } from "@wix/design-system";
import {
  MOCK_CATEGORIES,
  ALL_ARTICLES,
} from "../../../../constants/helpCenter";
import {
  HelpCenterCategoryProps,
  Article,
} from "../../../../interfaces/common/articles.interface";
import ListItemArticle from "./ListItemArticle";

export default function HelpCenterCategoryFixed({
  categoryId,
  subcategoryId,
  onNavigateToArticle,
}: HelpCenterCategoryProps) {
  const category = MOCK_CATEGORIES.find((cat) => cat.id === categoryId);

  // Get articles for this category from the centralized data
  const categoryArticles = [...ALL_ARTICLES].filter(
    (article) => article.category === categoryId
  );

  if (!category) {
    return (
      <Box padding="SP4" textAlign="center">
        <Heading as="h2" size="medium">
          Category Not Found
        </Heading>
        <Text appearance="T2">
          The category "{categoryId}" could not be found.
        </Text>
      </Box>
    );
  }

  const handleArticleClick = (articleSlug: string) => {
    console.log("Navigating to article:", articleSlug);
    onNavigateToArticle?.(articleSlug);
  };

  return (
    <Box
      direction="vertical"
      gap="SP8"
      width="100%"
      maxWidth="720px"
      paddingTop="SP8"
      paddingBottom="SP8"
    >
      <Box direction="vertical" gap="SP1">
        <Heading size="extraLarge">
          <Box
            style={{
              fontSize: "40px",
              lineHeight: "48px",
            }}
          >
            {category.title}
          </Box>
        </Heading>
        {/* <Text size="small" secondary>
          {category.description}
        </Text> */}
      </Box>

      {categoryArticles.length > 0 ? (
        <Box direction="vertical" gap="SP1">
          <Text weight="bold" size="medium" skin="disabled">
            <Box
              style={{
                fontSize: "18px",
                lineHeight: "24px",
              }}
              color="D40"
            >
              Articles
            </Box>
          </Text>

          <Layout gap={0}>
            {categoryArticles.map((article: Article, index: number) => (
              <Cell key={article.slug}>
                <ListItemArticle
                  article={article}
                  onClick={handleArticleClick}
                  hideDivider={index === categoryArticles.length - 1}
                />
              </Cell>
            ))}
          </Layout>
        </Box>
      ) : (
        <Box>
          <Text secondary>No articles available in this category yet.</Text>
          {categoryId === "contact-support" && (
            <Box marginTop="SP3">
              <Text appearance="T3">
                Contact our support team for personalized help with AI
                Packshots.
              </Text>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
