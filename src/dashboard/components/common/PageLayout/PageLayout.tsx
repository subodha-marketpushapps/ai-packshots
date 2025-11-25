import React, { useState } from "react";
import { Page, Text, Box } from "@wix/design-system";
import SectionFooter from "../SectionFooter/SectionFooter";

import MiniLogo from "./MiniLogo";

interface PageLayoutProps {
  title: string | undefined;
  subtitle?: string;
  children: React.ReactNode;
  actionBar?: React.ReactNode;
  pageTail?: React.ReactNode;
  subtitleAction?: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({
  title,
  subtitle,
  children,
  actionBar,
  pageTail,
  subtitleAction,
}) => {
  const pageRef = React.createRef<Page>();
  const [isMiniHeader, setIsMiniHeader] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onScroll = (htmlElement: any) => {
    let scrollY = htmlElement?.target?.scrollTop;
    if (scrollY == undefined || scrollY == null) scrollY = 79;
    setIsMiniHeader(scrollY > 78);
  };

  return (
    <>
      <Page
        ref={pageRef}
        height="100vh"
        className="mkp-page"
        scrollProps={{ onScrollChanged: onScroll }}
      >
        <Page.Header
          title={title}
          subtitle={
            <Box gap="SP1" verticalAlign="middle" direction="horizontal">
              <Text secondary>{subtitle}</Text>
              {subtitleAction}
            </Box>
          }
          actionsBar={actionBar}
          breadcrumbs={isMiniHeader ? "" : <MiniLogo />}
        />
        {pageTail && React.isValidElement(pageTail) && (
          <Page.Tail>{pageTail}</Page.Tail>
        )}
        <Page.Content>{children}</Page.Content>
      </Page>
      <SectionFooter />
    </>
  );
};

export default PageLayout;
