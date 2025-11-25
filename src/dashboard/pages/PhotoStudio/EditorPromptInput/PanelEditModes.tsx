import React from "react";
import {
  Box,
  FormField,
  Layout,
  Thumbnail,
  Text,
  TextButton,
  Image,
} from "@wix/design-system";
import { usePhotoStudio } from "../../../services/providers/PhotoStudioProvider";
import { useImagePreloader } from "../../../hooks/useImagePreloader";
import * as Icons from "@wix/wix-ui-icons-common";
import ImageEnhanceMode from "../../../../assets/images/image_thumb-enhance-mode.png";
import ImageEditMode from "../../../../assets/images/image_thumb-edit-mode.png";

interface PanelEditModesProps {
  onEditingModeChange: () => void;
}

// Local-only EditModeThumbnail component
const EditModeThumbnail: React.FC<{
  selected: boolean;
  onSelect: () => void;
  onLearnMore: () => void;
  title: string;
  subtitle: string;
  imageSrc?: string;
}> = ({ selected, onSelect, onLearnMore, title, subtitle, imageSrc }) => (
  <Thumbnail selected={selected} onClick={onSelect}>
    <Box>
      <Box minWidth={"200px"} width={"200px"} height={"150px"}>
        <Image
          src={imageSrc || ""}
          width={"100%"}
          height={"100%"}
          borderRadius={"7px 0 0 7px"}
        />
      </Box>
      <Box direction="vertical" gap={"SP2"} padding="18px">
        <Box gap={"SP1"} direction="vertical">
          <Text size="medium" weight="bold">
            {title}
          </Text>
          <Text size="small" secondary>
            {subtitle}
          </Text>
        </Box>
        <Box>
          <TextButton
            prefixIcon={<Icons.Academy />}
            size="small"
            onClick={onLearnMore}
          >
            Learn More
          </TextButton>
        </Box>
      </Box>
    </Box>
  </Thumbnail>
);

const PanelEditModes: React.FC<PanelEditModesProps> = ({
  onEditingModeChange,
}) => {
  const {
    outputSettings,
    setOutputSettings,
    openHelpCenter,
    openUseCasesModal,
    applyUseCase,
  } = usePhotoStudio();

  // Preload edit mode images - using useMemo to prevent recreating array
  const staticImages = React.useMemo(
    () => [ImageEnhanceMode, ImageEditMode],
    []
  );
  useImagePreloader(staticImages);

  return (
    <Box padding="16px 24px 24px 24px" direction="vertical" gap={"SP2"}>
      <FormField
        label="Edit Mode"
        infoContent="Choose how you want to edit your image"
      >
        <Layout cols={1} gap="12px">
          <EditModeThumbnail
            selected={outputSettings.editingMode === "enhance"}
            onSelect={() => {
              setOutputSettings({ ...outputSettings, editingMode: "enhance" });
              onEditingModeChange();
            }}
            onLearnMore={() =>
              openHelpCenter({ articleSlug: "using-enhance-mode" })
            }
            title="Enhance Image"
            subtitle="Customize your photo quality and make the final output match your vision."
            imageSrc={ImageEnhanceMode}
          />
          <EditModeThumbnail
            selected={outputSettings.editingMode === "edit"}
            onSelect={() => {
              setOutputSettings({ ...outputSettings, editingMode: "edit" });
              onEditingModeChange();
            }}
            onLearnMore={() =>
              openHelpCenter({ articleSlug: "using-edit-mode" })
            }
            title="Edit Image"
            subtitle="Edit images with text instructions and get the desired output."
            imageSrc={ImageEditMode}
          />
        </Layout>
      </FormField>
      <TextButton
        onClick={() => {
          openUseCasesModal();
          onEditingModeChange();
        }}
        prefixIcon={<Icons.Hint />}
      >
        Need Inspiration?
      </TextButton>
    </Box>
  );
};

export default PanelEditModes;
