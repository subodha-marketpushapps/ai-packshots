import React from "react";
import { Box, Badge, Text, Divider, Heading } from "@wix/design-system";
import { Article } from "../../../../interfaces";
import * as Icons from "@wix/wix-ui-icons-common";
import { getCategoryTitle } from "../../../../constants/helpCenter";

interface ListItemSearchResultProps {
  article: Article;
  onClick: (slug: string) => void;
  hideDivider?: boolean;
}

const ListItemSearchResult: React.FC<ListItemSearchResultProps> = ({
  article,
  onClick,
  hideDivider = false,
}) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      key={article.slug}
      onClick={() => onClick(article.slug)}
      style={{ cursor: "pointer" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Box
        color={hovered ? "B10" : undefined}
        direction="vertical"
        paddingTop="SP4"
        paddingBottom="SP4"
        gap="SP2"
      >
        <Box direction="horizontal" gap="SP2">
          <Badge skin="neutralLight" size="tiny">
            Article
          </Badge>
        </Box>

        <Box gap="SP2" align="space-between">
          <Box flex={1} gap={"SP1"} direction="vertical">
            <Heading size="medium" maxLines={1} ellipsis>
              <Box color={hovered ? "B10" : undefined}>{article.title}</Box>
            </Heading>
            <Text maxLines={3} ellipsis>
              {article?.overview}
            </Text>
          </Box>
          <Text size="small" secondary>
            <Box gap={1} verticalAlign="middle">
              <Icons.TimerSmall size={18} />
              {article.readingTime}
            </Box>
          </Text>
        </Box>
        <Box direction="horizontal" gap="SP2">
          <Badge skin="neutralLight" size="tiny" type="outlined">
            {getCategoryTitle(article.category)}
          </Badge>
        </Box>
      </Box>

      {!hideDivider && <Divider />}
    </div>
  );
};

export default ListItemSearchResult;
