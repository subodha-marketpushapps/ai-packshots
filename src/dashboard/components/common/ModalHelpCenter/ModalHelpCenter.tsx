import React from "react";
import {
  Modal,
  CustomModalLayout,
  Box,
  Heading,
  InfoIcon,
  IconButton,
} from "@wix/design-system";
import * as Icons from "@wix/wix-ui-icons-common";

import HelpCenter from "../HelpCenter";

const ModalPricingPlans: React.FC<{
  onModalClosed: () => void;
  isModalOpened: boolean;
}> = (props) => {
  return (
    <Modal
      isOpen={props.isModalOpened}
      onRequestClose={props.onModalClosed}
      shouldCloseOnOverlayClick={true}
      zIndex={9999999}
    >
      <Box
        gap={0}
        direction="vertical"
        backgroundColor="D10"
        borderRadius={8}
        position="relative"
        height={"calc(100dvh - 120px)"}
        width={"calc(100dvw - 120px)"}
      >
        <Box
          padding="SP1"
          paddingLeft={"SP2"}
          paddingTop={"SP1"}
          paddingBottom={"SP1"}
          flexGrow={1}
          align="space-between"
          borderBottomWidth="1px"
          borderBottomStyle="solid"
          borderBottomColor="D60"
          maxHeight={"40px"}
        >
          <Box
            direction="horizontal"
            gap="SP1"
            verticalAlign="middle"
            align="space-between"
            width={"100%"}
            marginRight={"SP2"}
          >
            <Box gap="SP1" verticalAlign="middle" color="D70">
              <Icons.Academy size={24} />
              <Heading size="tiny" light>
                Learn Center
              </Heading>
            </Box>
          </Box>
          <IconButton
            size="small"
            skin="light"
            priority="tertiary"
            onClick={props.onModalClosed}
          >
            <Icons.Dismiss />
          </IconButton>
        </Box>
        <Box
          align="center"
          verticalAlign="middle"
          backgroundColor="D70"
          width="100%"
          height="calc(100% - 40px)"
          borderRadius="0 0 8px 8px"
          transition="transform 0.3s ease"
          scrollBehavior="smooth"
          overflow="hidden"
        >
          <HelpCenter />
        </Box>
      </Box>
    </Modal>
  );
};
export default ModalPricingPlans;
