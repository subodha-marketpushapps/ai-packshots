import React, { useEffect, useCallback } from "react";
import StudioModalBase from "./StudioModalBase";
import { Box } from "@wix/design-system";

import { usePhotoStudio } from "../../../services/providers/PhotoStudioProvider";
import HelpCenter from "../../../components/common/HelpCenter";

const ModalHelpCenter: React.FC = React.memo(() => {
  const {
    isHelpCenterModalOpen: isModalOpen,
    helpCenterConfig,
    closeHelpCenter,
  } = usePhotoStudio();

  const handleOnClose = useCallback(() => {
    closeHelpCenter();
  }, [closeHelpCenter]);

  // Close modal on Escape key
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleOnClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, handleOnClose]);

  return (
    <StudioModalBase isOpen={isModalOpen}>
      <Box direction="vertical" width="100%" align="center" position="relative">
        <HelpCenter
          initialCategoryId={helpCenterConfig.initialCategoryId}
          initialArticleSlug={helpCenterConfig.initialArticleSlug}
          onClose={handleOnClose}
        />
      </Box>
    </StudioModalBase>
  );
});

export default ModalHelpCenter;
