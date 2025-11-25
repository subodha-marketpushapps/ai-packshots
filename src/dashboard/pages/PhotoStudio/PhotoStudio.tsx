import React, { useMemo, useState, useEffect } from "react";
import {
  Box,
  IconButton,
  Modal,
  Tooltip,
  BounceAnimation,
  PulseAnimation,
} from "@wix/design-system";
import * as Icons from "@wix/wix-ui-icons-common";

import StudioHeader from "./StudioHeader";
import PanelImageExplorer from "./StudioImageExplorer";
import StudioEditor from "./StudioEditor";
import {
  EmptyStateError,
  EmptyStateLoading,
} from "../../components/ui/PageLoadingStatus";
import { usePhotoStudio } from "../../services/providers/PhotoStudioProvider";
import ModalImageDetails from "./Modals/ModalImageDetails";
import ModalRequestUpgrade from "./Modals/ModalRequestUpgrade";
import ModalRequestUnpublish from "./Modals/ModalRequestUnpublish";
import ModalExploreUseCases from "./Modals/ModalExploreUseCases";
import { useStatusToast } from "../../services/providers/StatusToastProvider";
import ModalHelpCenter from "./Modals/ModalLearnCenter";

const PhotoStudio: React.FC = () => {
  const {
    apiLoading,
    isPhotoStudioOpen,
    closePhotoStudio,
    openUseCasesModal,
    isLoadingImages,
    imagesError,
    editorSettings,
  } = usePhotoStudio();
  const { addToast } = useStatusToast();

  // State for bounce animation
  const [bounceActive, setBounceActive] = useState(false);
  // State for pulse animation
  const [pulseActive, setPulseActive] = useState(false);

  // Memoize loading/error states to prevent unnecessary re-renders
  const showLoadingOverlay = useMemo(
    () => isLoadingImages || imagesError,
    [isLoadingImages, imagesError]
  );
  const overlayOpacity = useMemo(
    () => (!isLoadingImages && !imagesError ? 1 : 0),
    [isLoadingImages, imagesError]
  );

  // Trigger bounce animation after loading completes
  useEffect(() => {
    if (!showLoadingOverlay && !imagesError) {
      const timer = setTimeout(() => {
        setBounceActive(true);
      }, 1000); // 1 second delay after loading completes

      return () => clearTimeout(timer);
    }
  }, [showLoadingOverlay, imagesError]);

  const handleOnRequestClose = () => {
    if (editorSettings.isModalImageDetailsOpen) return;
    if (apiLoading) {
      addToast({
        content: "Please wait for the current operation to finish.",
        status: "warning",
      });
      return;
    }
    closePhotoStudio();
  };

  const handleBounceEnd = () => {
    setBounceActive(false);
    // Start pulse animation after bounce completes
    setPulseActive(true);
    // Stop pulse after 2 seconds
    setTimeout(() => {
      setPulseActive(false);
    }, 2000);
  };

  return (
    <Modal
      screen="full"
      isOpen={isPhotoStudioOpen}
      onRequestClose={handleOnRequestClose}
    >
      <Box
        height={
          window.innerHeight < 900
            ? "calc(100dvh - 24px)"
            : "calc(100dvh - 120px)"
        }
        width={
          window.innerWidth < 900
            ? "calc(100dvw - 100px)"
            : "calc(100dvw - 120px)"
        }
        gap={0}
        direction="vertical"
        backgroundColor="D80"
        borderRadius={8}
        position="relative"
      >
        <ModalImageDetails />
        <ModalRequestUpgrade />
        <ModalRequestUnpublish />
        <ModalExploreUseCases />
        <ModalHelpCenter />
        <StudioHeader />
        {showLoadingOverlay && (
          <Box
            align="center"
            verticalAlign="middle"
            backgroundColor="D70"
            width="100%"
            height="calc(100% - 55px)"
            padding={"SP4"}
            position="absolute"
            top={0}
            left={0}
            zIndex={99}
            borderRadius="0 0 8px 8px"
            transform="translateY(55px)"
          >
            {isLoadingImages && (
              <EmptyStateLoading loadingText="Loading images..." />
            )}
            {imagesError && (
              <EmptyStateError
                title="We couldn't load your images"
                subtitle="There was a problem fetching your generated images. Please try again later."
                refreshActions={closePhotoStudio}
              />
            )}
          </Box>
        )}
        <Box
          align="center"
          verticalAlign="middle"
          backgroundColor="D70"
          width="100%"
          height="calc(100% - 55px)"
          borderRadius="0 0 8px 8px"
          opacity={overlayOpacity}
          transition="transform 0.3s ease"
        >
          <Box
            padding={"SP4"}
            height="100%"
            maxHeight={"100%"}
            position={
              editorSettings.isFileExplorerOpen ? "relative" : "absolute"
            }
            top={editorSettings.isFileExplorerOpen ? 0 : 54}
            left={0}
            transition="transform 0.3s ease"
          >
            <PanelImageExplorer />
          </Box>

          <Box
            flexGrow={1}
            width="100%"
            direction="vertical"
            maxHeight={"100%"}
            height={"100%"}
            transition="transform 0.3s ease"
            overflow="hidden"
          >
            <StudioEditor />
          </Box>
        </Box>
        <Box position="absolute" top={73} right={18}>
          <Tooltip content="Need Inspiration?" placement="left">
            <PulseAnimation active={pulseActive} color="B10" borderRadius="50%">
              <BounceAnimation onEnd={handleBounceEnd} active={bounceActive}>
                <IconButton
                  skin="standard"
                  priority="secondary"
                  style={{ backgroundColor: "Y20" }}
                  onClick={openUseCasesModal}
                >
                  <Icons.Hint />
                </IconButton>
              </BounceAnimation>
            </PulseAnimation>
          </Tooltip>
        </Box>
      </Box>
    </Modal>
  );
};

export default PhotoStudio;
