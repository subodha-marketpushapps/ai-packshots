import React from "react";
import { Box, Heading, Text, Badge } from "@wix/design-system";
import { TimerSmall } from "@wix/wix-ui-icons-common";
import { Article } from "../../../../interfaces";

interface CardArticlePreviewProps {
  article: Article;
  onClick: (article: Article) => void;
}

const CardArticlePreview: React.FC<CardArticlePreviewProps> = ({
  article,
  onClick,
}) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      key={article.slug}
      onClick={() => onClick(article)}
      style={{
        display: "flex",
        cursor: "pointer",
        height: "100%",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Box
        padding="SP4"
        direction="vertical"
        gap="SP3"
        borderRadius={16}
        borderWidth={1}
        borderStyle="solid"
        borderColor="D60"
        verticalAlign="space-between"
      >
        <Box direction="vertical" gap={"SP2"}>
          <Box direction="horizontal" gap="SP2">
            <Badge skin="neutralLight" size="tiny">
              Article
            </Badge>
          </Box>

          <Box display="flex" align="center" gap="SP3">
            <Box
              direction="vertical"
              gap="SP1"
              style={{ flexGrow: 1 }}
              overflow="hidden"
              maxWidth={"100%"}
            >
              <Text
                maxLines={2}
                ellipsis
                weight="bold"
                size="medium"
                skin={hovered ? "primary" : "standard"}
              >
                {article.title}
              </Text>

              <Text maxLines={3} ellipsis size="small">
                {article.overview}
              </Text>
            </Box>
          </Box>
        </Box>

        <Box align="left">
          <Text size="tiny" skin="disabled">
            <Box gap={1} verticalAlign="middle" color="D30">
              <TimerSmall size={16} />
              {article.readingTime} read
            </Box>
          </Text>
        </Box>
      </Box>
    </div>
  );
};

export default CardArticlePreview;
