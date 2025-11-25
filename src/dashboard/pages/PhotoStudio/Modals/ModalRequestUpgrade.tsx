import React, { useCallback } from "react";
import StudioModalBase from "./StudioModalBase";
import {
  Box,
  Heading,
  Text,
  Button,
  Image,
  IconButton,
} from "@wix/design-system";
import * as Icons from "@wix/wix-ui-icons-common";

import { usePhotoStudio } from "../../../services/providers/PhotoStudioProvider";
import { useIntercom } from "react-use-intercom";

import { openWixUpgradePage } from "../../../utils/open-wix-page";

import { wixSiteDataState } from "../../../services/state";
import { useRecoilValue } from "recoil";

// import ImageEnhancedPhoto from "../../../../assets/images/image_modal-upgrade-packshots.png";

const ModalRequestUpgrade: React.FC = () => {
  const { hideUpgradeModal, subscription, isUpgradeModalOpen } =
    usePhotoStudio();
  const { showNewMessage } = useIntercom();
  const { instanceId } = useRecoilValue(wixSiteDataState);

  const handleOnClose = useCallback(() => {
    hideUpgradeModal();
  }, [hideUpgradeModal]);

  const openIntercomWithContent = useCallback(
    (message: string | undefined) => showNewMessage(message),
    [showNewMessage]
  );

  const handleOpenWixUpgradePage = useCallback(() => {
    openWixUpgradePage(instanceId);
  }, [instanceId]);

  if (!isUpgradeModalOpen) return null;

  const showUpgrade =
    subscription?.creditsAvailable !== undefined &&
    subscription.creditsAvailable <= 3;

  if (!isUpgradeModalOpen) return null;

  return (
    <StudioModalBase isOpen={isUpgradeModalOpen}>
      <Box
        minWidth={600}
        backgroundColor="D80"
        margin="auto"
        width={"100%"}
        borderRadius={8}
        maxWidth={900}
        height={600}
        overflow="hidden"
        position="relative"
      >
        <Box
          width={"100%"}
          height={600}
          backgroundColor="D80"
          position="absolute"
          top={0}
          left={0}
        >
          <Image
            src={
              "https://mkp-prod.nyc3.cdn.digitaloceanspaces.com/ai-packshots/image_upgarde-modal-background.png"
            }
            width="100%"
            height="100%"
            borderRadius={0}
          />
        </Box>
        <Box
          align="right"
          padding={"SP1"}
          position="absolute"
          top={0}
          right={0}
        >
          <IconButton
            onClick={handleOnClose}
            skin="dark"
            priority="tertiary"
            size="large"
          >
            <Icons.Dismiss />
          </IconButton>
        </Box>
        <Box
          width={"50%"}
          direction="vertical"
          position="absolute"
          right={60}
          backgroundColor="D80"
          borderRadius={8}
          top={"calc(50% - 90px)"}
        >
          <Box
            padding={"SP3 SP4"}
            gap="SP3"
            width={"100%"}
            align="space-between"
            position="relative"
          >
            <Box direction="vertical" gap={"2px"}>
              <Heading size="medium">Upgrade Your Plan</Heading>
              <Text secondary>
                {showUpgrade
                  ? "You've exhausted your plan credits. Upgrade to a higher plan to generate new images."
                  : "Upgrade your plan to get more credits."}
              </Text>
            </Box>
          </Box>

          <Box
            padding={"SP3 SP4"}
            verticalAlign="middle"
            gap="SP1"
            align="left"
          >
            <Button
              onClick={() =>
                openIntercomWithContent(
                  "Hi, I have some questions about pricing."
                )
              }
              priority="secondary"
              skin="premium"
            >
              Need support?
            </Button>
            <Button
              suffixIcon={<Icons.ExternalLink />}
              onClick={handleOpenWixUpgradePage}
              skin="premium"
            >
              Upgrade
            </Button>
          </Box>
        </Box>
      </Box>
    </StudioModalBase>
  );
};

export default ModalRequestUpgrade;
