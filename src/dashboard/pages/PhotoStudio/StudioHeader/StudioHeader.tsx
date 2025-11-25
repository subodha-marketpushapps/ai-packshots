import React from "react";
import {
  Box,
  Heading,
  IconButton,
  InfoIcon,
  Divider,
  TextButton,
} from "@wix/design-system";
import * as Icons from "@wix/wix-ui-icons-common";
import { usePhotoStudio } from "../../../services/providers/PhotoStudioProvider";
import { useStatusToast } from "../../../services/providers/StatusToastProvider";
import StudioSubscriptionInfo from "./StudioSubscriptionInfo";

const PhotoStudioHeader: React.FC = () => {
  const {
    closePhotoStudio,
    apiLoading,
    isLoadingImages,
    setIsHelpCenterModalOpen,
    isHelpCenterModalOpen,
  } = usePhotoStudio();
  const { addToast } = useStatusToast();
  const handleDismiss = () => {
    if (!apiLoading) {
      closePhotoStudio();
    } else {
      addToast({
        content: "Please wait for the current operation to finish.",
        status: "warning",
      });
    }
  };
  const openHelpCenterModal = () => {
    setIsHelpCenterModalOpen(!isHelpCenterModalOpen);
  };
  const closeHelpCenterModal = () => {
    setIsHelpCenterModalOpen(false);
  };
  return (
    <Box
      padding="SP2"
      paddingLeft={"SP4"}
      flexGrow={1}
      align="space-between"
      borderBottomWidth="1px"
      borderBottomStyle="solid"
      borderBottomColor="D60"
      height={"54px"}
    >
      <Box
        direction="horizontal"
        gap="SP1"
        verticalAlign="middle"
        align="space-between"
        width={"100%"}
        marginRight={"SP2"}
      >
        <Box gap="SP2" height={"100%"} align="center" verticalAlign="middle">
          <Box gap="SP1">
            <Heading size="medium">AI Packshots</Heading>
            <InfoIcon content="Enhance and refine your product images effortlessly with AI-powered tools." />
          </Box>
          <Divider direction="vertical" />
          {!isHelpCenterModalOpen && (
            <TextButton
              prefixIcon={<Icons.Academy />}
              onClick={openHelpCenterModal}
              disabled={isLoadingImages}
            >
              Learn more
            </TextButton>
          )}
          {isHelpCenterModalOpen && (
            <TextButton
              prefixIcon={<Icons.ChevronLeft />}
              onClick={closeHelpCenterModal}
            >
              Back to Studio
            </TextButton>
          )}
        </Box>

        {!isHelpCenterModalOpen && (
          <Box align="right" flexGrow={1}>
            <StudioSubscriptionInfo />
          </Box>
        )}

        {!isHelpCenterModalOpen && <Divider direction="vertical" />}
      </Box>

      <IconButton
        size="small"
        skin="dark"
        priority="tertiary"
        onClick={handleDismiss}
      >
        <Icons.Dismiss />
      </IconButton>
    </Box>
  );
};

export default PhotoStudioHeader;
