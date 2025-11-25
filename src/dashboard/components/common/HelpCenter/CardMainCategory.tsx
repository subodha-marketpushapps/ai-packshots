import React from "react";
import {
  Box,
  Heading,
  Text,
  Badge,
  Image,
  TextButton,
} from "@wix/design-system";
import { ChevronRight } from "@wix/wix-ui-icons-common";
import { Category } from "../../../../interfaces";
import {
  getFirstArticlesByCategory,
  getArticlesByCategory,
} from "../../../../constants/helpCenter";
import ListItemArticle from "./ListItemArticle";

// Import category images
import imageQuickStart from "../../../../assets/images/image_category-quick-start.png";
import imageUseCases from "../../../../assets/images/image_category-use-cases.png";
import imageHowToGuides from "../../../../assets/images/image_category-how-to-guides.png";
import imageProTips from "../../../../assets/images/image_category-pro-tips.png";
import imageTroubleshooting from "../../../../assets/images/image_category-troubleshooting.png";
import imageContactSupport from "../../../../assets/images/image_category-contact-support.png";

// Category image mapping
const categoryImages: Record<string, string> = {
  "quick-start": imageQuickStart,
  "use-cases": imageUseCases,
  "how-to-guides": imageHowToGuides,
  "pro-tips": imageProTips,
  "troubleshooting": imageTroubleshooting,
  "contact-support": imageContactSupport,
};

interface CardMainCategoryProps {
  category: Category;
  onClick: (categoryId: string) => void;
  onArticleClick: (slug: string) => void;
}

const CardMainCategory: React.FC<CardMainCategoryProps> = ({
  category,
  onClick,
  onArticleClick,
}) => {
  // Get first 3 articles for this category
  const firstThreeArticles = getFirstArticlesByCategory(category.id, 3);
  const totalArticles = getArticlesByCategory(category.id);
  const remainingCount = totalArticles.length - firstThreeArticles.length;

  const [hovered, setHovered] = React.useState(false);

  return (
    <Box
      direction="vertical"
      borderRadius={16}
      borderWidth={1}
      borderStyle="solid"
      borderColor="D60"
      height={"100%"}
    >
      <Box width={"100%"} maxHeight="190px">
        <Image
          borderRadius="15px 15px 0 0"
          src={categoryImages[category.id] || imageQuickStart}
          alt={`${category.title} category`}
          width="100%"
          height="190px"
          style={{ objectFit: "cover" }}
        />
      </Box>
      <Box
        padding="SP4"
        direction="vertical"
        gap="SP3"
        height={"100%"}
        verticalAlign="space-between"
      >
        <Box direction="vertical" gap="SP2">
          <Box display="flex" align="center" gap="SP3">
            <Box
              direction="vertical"
              gap="SP1"
              style={{ flexGrow: 1, cursor: "pointer" }}
            >
              <Heading
                size="medium"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onClick={() => onClick(category.id)}
              >
                <Box color={hovered ? "B10" : undefined}>{category.title}</Box>
              </Heading>
              {/* <Text>{category.description}</Text> */}
            </Box>
          </Box>

          {/* Show first 3 articles */}
          {firstThreeArticles.length > 0 && (
            <Box direction="vertical" gap="SP1">
              {firstThreeArticles.map((article, index) => (
                <ListItemArticle
                  key={article.slug}
                  article={article}
                  onClick={onArticleClick}
                  style="compact"
                />
              ))}
            </Box>
          )}
        </Box>

        <Box
          display="flex"
          align="center"
          style={{ justifyContent: "space-between" }}
        >
          <Box display="flex" gap="SP2">
            {/* {category.subcategories && category.subcategories.length > 0 && (
              <Badge skin="standard" size="small">
                {category.subcategories.length} topics
              </Badge>
            )} */}
            {remainingCount > 0 ? (
              <Text size="small">
                <Box color={"D30"}>
                  {" "}
                  +{remainingCount} Article{remainingCount === 1 ? "" : "s"}
                </Box>
              </Text>
            ) : (
              <Text size="small">
                {/* <Box color={"D30"}>No additional Articles</Box> */}
              </Text>
            )}
          </Box>

          {/* {remainingCount > 0 && ( */}
            <TextButton onClick={() => onClick(category.id)} size="small">
              Show All
            </TextButton>
          {/* )} */}
        </Box>
      </Box>
    </Box>
  );
};

export default CardMainCategory;
