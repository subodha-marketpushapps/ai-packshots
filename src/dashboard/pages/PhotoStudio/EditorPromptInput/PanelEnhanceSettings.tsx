import React from "react";
import {
  Box,
  FieldSet,
  FormField,
  MultiSelect,
  SegmentedToggle,
  SidePanel,
  TextButton,
} from "@wix/design-system";
import * as Icons from "@wix/wix-ui-icons-common";
import { usePhotoStudio } from "../../../services/providers/PhotoStudioProvider";

interface PanelEnhanceSettingsProps {
  onCloseButtonClick: () => void;
}

const PanelEnhanceSettings: React.FC<PanelEnhanceSettingsProps> = ({
  onCloseButtonClick,
}) => {
  const { setPromptSettings, promptSettings } = usePhotoStudio();

  const qualityOptions = [
    { id: "clarity", value: "Image clarity" },
    { id: "sharpness", value: "Sharpness" },
    { id: "lighting", value: "Lighting" },
    { id: "shadows", value: "Shadows" },
    { id: "color", value: "Color Balance" },
  ];
  return (
    <SidePanel
      onBackButtonClick={onCloseButtonClick}
      skin="floating"
      width="300px"
    >
      <SidePanel.Content noPadding>
        <Box height={6}></Box>
        <SidePanel.Field divider={false}>
          <FormField
            label="Photo quality"
            infoContent="Add quality tags to enhance your image"
          >
            <MultiSelect
              tags={(promptSettings?.qualityTags ?? []).map((tag) => {
                const found = qualityOptions.find((opt) => opt.id === tag);
                return { id: tag, label: found ? found.value : tag };
              })}
              options={qualityOptions}
              size="small"
              customSuffix={
                (promptSettings.qualityTags ?? []).length < 5 ? (
                  <Box>
                    <TextButton size="small" prefixIcon={<Icons.Add />}>
                      Add Improvement
                    </TextButton>
                  </Box>
                ) : null
              }
              onSelect={(option) => {
                setPromptSettings((prev) => ({
                  ...prev,
                  qualityTags: [
                    ...(prev.qualityTags ?? []),
                    option.id as string,
                  ],
                }));
              }}
              onRemoveTag={(option) => {
                setPromptSettings((prev) => ({
                  ...prev,
                  qualityTags: (prev.qualityTags ?? []).filter(
                    (t) => t !== option
                  ),
                }));
              }}
            />
          </FormField>
        </SidePanel.Field>
        <SidePanel.Field divider={false}>
          <FieldSet
            legend="Product position"
            direction="horizontal"
            infoContent="Choose how the product is positioned in the image"
          >
            <Box>
              <SegmentedToggle>
                <Box>
                  <SegmentedToggle.Button
                    value="original"
                    selected={promptSettings.position === "original"}
                    onClick={() =>
                      setPromptSettings((prev) => ({
                        ...prev,
                        position: "original",
                      }))
                    }
                    size="small"
                  >
                    Original
                  </SegmentedToggle.Button>
                </Box>
                <Box>
                  <SegmentedToggle.Button
                    value="ai"
                    selected={promptSettings.position === "ai"}
                    onClick={() =>
                      setPromptSettings((prev) => ({
                        ...prev,
                        position: "ai",
                      }))
                    }
                    size="small"
                  >
                    AI Generated
                  </SegmentedToggle.Button>
                </Box>
              </SegmentedToggle>
            </Box>
          </FieldSet>
        </SidePanel.Field>
        <SidePanel.Field divider={false}>
          <FieldSet
            legend="Photo Background"
            direction="horizontal"
            infoContent="Select the background type for your image"
          >
            <SegmentedToggle>
              <Box>
                <SegmentedToggle.Button
                  value="original"
                  onClick={() =>
                    setPromptSettings((prev) => ({
                      ...prev,
                      background: "original",
                    }))
                  }
                  selected={promptSettings.background === "original"}
                  size="small"
                >
                  Original
                </SegmentedToggle.Button>
              </Box>
              <Box>
                <SegmentedToggle.Button
                  value="color"
                  onClick={() =>
                    setPromptSettings((prev) => ({
                      ...prev,
                      background: "color",
                    }))
                  }
                  selected={promptSettings.background === "color"}
                  size="small"
                >
                  Color
                </SegmentedToggle.Button>
              </Box>
              <Box>
                <SegmentedToggle.Button
                  value="ai"
                  onClick={() =>
                    setPromptSettings((prev) => ({
                      ...prev,
                      background: "ai",
                    }))
                  }
                  selected={promptSettings.background === "ai"}
                  size="small"
                >
                  AI Generated
                </SegmentedToggle.Button>
              </Box>
            </SegmentedToggle>
          </FieldSet>
        </SidePanel.Field>
        <Box height={14}></Box>
      </SidePanel.Content>
    </SidePanel>
  );
};

export default PanelEnhanceSettings;
