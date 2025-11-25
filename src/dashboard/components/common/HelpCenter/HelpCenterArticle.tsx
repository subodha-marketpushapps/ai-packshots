import React, { useState, useEffect } from "react";
import frontMatter from "front-matter";
import {
  Box,
  Text,
  Heading,
  Divider,
  TextButton,
  Image,
  SkeletonGroup,
  SkeletonLine,
  SkeletonRectangle,
} from "@wix/design-system";
import * as Icons from "@wix/wix-ui-icons-common";
import { HelpCenterArticleProps } from "../../../../interfaces/common/articles.interface";
import {
  parseMarkdownContent,
  InlineMarkdownContext,
} from "../../../utils/markdown";
import { ALL_ARTICLES } from "../../../../constants/helpCenter";

interface FrontMatter {
  title: string;
  readingTime: string;
  category?: string;
  difficulty?: "beginner" | "intermediate" | "advanced";
  tags?: string[];
  related?: string[];
  lastUpdated?: string | Date;
}

export default function HelpCenterArticle({
  articleSlug,
  onNavigateBack,
  onNavigateToArticle,
}: HelpCenterArticleProps) {
  const [content, setContent] = useState<string>("");
  const [meta, setMeta] = useState<FrontMatter | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Helper function to check if a link is an internal article link
  const isInternalArticleLink = (href: string): boolean => {
    // Check if it's a relative link that looks like an article slug
    return Boolean(
      href &&
        !href.startsWith("http") &&
        !href.startsWith("mailto:") &&
        !href.startsWith("tel:") &&
        !href.includes(".")
    );
  };

  // Helper function to extract article slug from link
  const extractArticleSlug = (href: string): string => {
    // Remove leading slash if present and return the slug
    return href.startsWith("/") ? href.slice(1) : href;
  };

  // Create markdown context for the modular parser
  const markdownContext: InlineMarkdownContext = {
    onNavigateToArticle,
    isInternalArticleLink,
    extractArticleSlug,
  };

  useEffect(() => {
    async function loadArticle() {
      setLoading(true);
      setError(null);

      try {
        // Start both the article loading and minimum delay simultaneously
        const articlePromise = import(
          `../../../../constants/articles/${articleSlug}.md?raw`
        );
        const minDelayPromise = new Promise((resolve) =>
          setTimeout(resolve, 1000)
        );

        // Wait for both the article to load AND the minimum 3-second delay
        const [raw] = await Promise.all([articlePromise, minDelayPromise]);

        const parsed = frontMatter<FrontMatter>(raw.default || raw);
        const sanitizedMeta = {
          ...parsed.attributes,
          // Ensure lastUpdated is always a string
          lastUpdated: parsed.attributes.lastUpdated
            ? formatDate(parsed.attributes.lastUpdated)
            : undefined,
        } as FrontMatter;
        setMeta(sanitizedMeta);
        setContent(parsed.body);
      } catch (err) {
        console.error(`Error loading article ${articleSlug}:`, err);
        setError("Article not found or could not be loaded.");
        setMeta(null);
        setContent("");
      } finally {
        setLoading(false);
      }
    }

    if (articleSlug) {
      loadArticle();
    }
  }, [articleSlug]);

  if (loading) {
    return (
      <Box
        direction="vertical"
        gap="SP8"
        width="100%"
        maxWidth="720px"
        paddingTop="SP8"
        paddingBottom="SP8"
      >
        <SkeletonGroup skin="light">
          {/* Loading skeleton for back button */}
          {/* <Box marginBottom="SP2">
            <SkeletonRectangle width="80px" height="32px" />
          </Box> */}

          {/* Loading skeleton for article header */}
          <Box direction="vertical" gap="SP3" marginBottom="SP8">
            <SkeletonRectangle width="80%" height="48px" />
            <SkeletonRectangle width="100px" height="16px" />
          </Box>

          {/* Loading skeleton for content */}
          <Box marginTop="SP4" direction="vertical" gap="SP3">
            <SkeletonLine width="90%" />
            <SkeletonLine width="100%" />
            <SkeletonLine width="95%" />
            <SkeletonLine width="88%" />

            <Box marginTop="SP3" marginBottom="SP3">
              <SkeletonRectangle width="70%" height="32px" />
            </Box>

            <SkeletonLine width="92%" />
            <SkeletonLine width="100%" />
            <SkeletonLine width="85%" />
            <SkeletonLine width="93%" />

            <Box marginTop="SP3" marginBottom="SP3">
              <SkeletonRectangle width="100%" height="32px" />
            </Box>

            <SkeletonLine width="88%" />
            <SkeletonLine width="95%" />
            <SkeletonLine width="90%" />
          </Box>
        </SkeletonGroup>
      </Box>
    );
  }

  if (error || !meta) {
    return (
      <Box
        direction="vertical"
        gap={2}
        width="100%"
        maxWidth="720px"
        paddingTop="SP8"
      >
        <Text secondary>{error || "Article not found"}</Text>
        {onNavigateBack && (
          <TextButton prefixIcon={<Icons.ArrowLeft />} onClick={onNavigateBack}>
            Go Back
          </TextButton>
        )}
      </Box>
    );
  }

  return (
    <Box
      direction="vertical"
      gap="SP4"
      width="100%"
      maxWidth="720px"
      paddingTop="SP8"
      paddingBottom="SP8"
    >
      {/* Header with back navigation */}
      {/* {onNavigateBack && (
        <Box marginBottom="SP2" marginLeft={"-24px"}>
          <TextButton
            prefixIcon={<Icons.ArrowLeft />}
            onClick={onNavigateBack}
            size="small"
          >
            Back
          </TextButton>
        </Box>
      )} */}

      {/* Article header */}
      <Box direction="vertical" gap={2}>
        <Heading size="extraLarge">
          <Box
            style={{
              fontSize: "40px",
              lineHeight: "48px",
            }}
          >
            {meta.title}
          </Box>
        </Heading>

        <Box gap={3} verticalAlign="middle">
          <Text size="small" skin="disabled">
            <Box gap={1} verticalAlign="middle">
              <Icons.TimerSmall size={18} />
              {meta.readingTime} read
            </Box>
          </Text>

          {/* {meta.difficulty && (
            <Text size="small" skin="disabled">
              <Box gap={1} verticalAlign="middle">
                <Icons.InfoCircleSmall size={18} />
                {meta.difficulty}
              </Box>
            </Text>
          )}

          {meta.lastUpdated && (
            <Text size="small" skin="disabled">
              Updated {meta.lastUpdated}
            </Text>
          )} */}
        </Box>

        {/* {meta.tags && meta.tags.length > 0 && (
          <Box gap={1} marginTop="SP1">
            {meta.tags.map((tag) => (
              <Text
                key={tag}
                size="tiny"
                skin="disabled"
                style={{
                  padding: "2px 8px",
                  backgroundColor: "#f0f0f0",
                  borderRadius: "4px",
                  display: "inline-block",
                }}
              >
                {tag}
              </Text>
            ))}
          </Box>
        )} */}
      </Box>

      {/* <Divider /> */}

      {/* Markdown Content */}
      <Box marginTop="SP4" direction="vertical">
        {parseMarkdownContent(content, markdownContext)}
      </Box>

      {/* Related articles footer */}
      {meta.related && meta.related.length > 0 && (
        <>
          <Divider />
          <Box marginTop="SP4" direction="vertical" gap={2}>
            <Heading as="h3" size="medium">
              Related articles
            </Heading>
            <Box direction="vertical" gap={1}>
              {ALL_ARTICLES.filter((article) =>
                meta.related?.includes(article.slug)
              ).map((article) => (
                <TextButton
                  key={article.slug}
                  size="small"
                  onClick={() => {
                    if (onNavigateToArticle) {
                      onNavigateToArticle(article.slug);
                    } else {
                      console.log(
                        `Navigate to related article: ${article.slug}`
                      );
                    }
                  }}
                  prefixIcon={<Icons.Article />}
                >
                  {article.title}
                </TextButton>
              ))}
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
}

function formatDate(date: string | Date): string {
  if (typeof date === "string") {
    return date;
  }
  if (date instanceof Date) {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return String(date);
}

function formatTitle(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
