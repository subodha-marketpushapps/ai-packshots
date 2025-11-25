import React, { useEffect, useCallback, useState, useMemo } from "react";
import {
  Box,
  Text,
  Layout,
  Button,
  Badge,
  Heading,
  IconButton,
  Image,
  Tooltip,
  Divider,
  SectionHelper,
} from "@wix/design-system";
import * as Icons from "@wix/wix-ui-icons-common";
import StudioModalBase from "./StudioModalBase";
import { usePhotoStudio } from "../../../services/providers/PhotoStudioProvider";
import { useImagePreloader } from "../../../hooks/useImagePreloader";
import {
  UseCase,
  getUseCasesByCategory,
  getCategoryInfo,
} from "../../../../constants/useCases";

// Function to get use case image
const getUseCaseImage = (imageName: string): string => {
  try {
    // Use Vite's explicit glob import to get the proper asset URLs
    const modules = import.meta.glob(
      "../../../../assets/images/articles/*.{png,jpg,jpeg,svg}",
      {
        eager: true,
        as: "url",
      }
    );

    const imagePath = `../../../../assets/images/articles/${imageName}`;
    const imageUrl = modules[imagePath];

    if (imageUrl) {
      return imageUrl;
    }

    console.warn(`Image not found: ${imageName}`);
    return "";
  } catch (error) {
    console.warn(`Error loading image: ${imageName}`, error);
    return "";
  }
};

const UseCaseCard: React.FC<{
  useCase: UseCase;
  onSelect: () => void;
}> = ({ useCase, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transition: "all 0.2s ease-in-out",
      }}
    >
      <Box
        direction="vertical"
        borderRadius={"13px"}
        border="1px solid"
        borderColor="D70"
        position="relative"
        marginBottom={"SP4"}
        style={{
          transition: "all 0.2s ease-in-out",
        }}
      >
        {/* <Box>
        <Text size="small" align="center">
          {useCase.title}
        </Text>
        <Text size="small" secondary align="center">
          {useCase.description}
        </Text>
      </Box> */}

        {/* Before/After Images Preview */}
        <Box gap="8px" align="center">
          <Box align="center" width={"100%"}>
            <Image
              src={getUseCaseImage(useCase.image)}
              width={"100%"}
              height={"auto"}
              alt={useCase.title}
              borderRadius={"12px"}
            />
          </Box>
        </Box>

        <div onClick={onSelect} style={{ cursor: "pointer" }}>
          <Box
            padding={"16px"}
            backgroundColor="D80"
            borderRadius="12px 12px 24px 24px"
            gap={"SP2"}
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
              transition: "all 0.2s ease-in-out",
              overflow: "hidden",
            }}
            direction="vertical"
            position="absolute"
            bottom={"-24px"}
            left={0}
            right={0}
            marginLeft={"SP4"}
            marginRight={"SP4"}
          >
            <Text size="small">"{useCase.prompt}"</Text>

            <Box
              align="space-between"
              gap={"SP2"}
              width="100%"
              style={{
                transform: isHovered ? "translateY(0)" : "translateY(10px)",
                transition: "all 0.2s ease-in-out",
              }}
              marginBottom={isHovered ? 0 : "-42px"}
            >
              <Tooltip
                content={`Better results with ${useCase.mode === "edit" ? "Edit Image" : "Enhance Image"
                  } mode`}
                placement="bottom"
              >
                <Button
                  skin="ai"
                  size="small"
                  priority="secondary"
                  prefixIcon={
                    useCase.mode === "enhance" ? (
                      <Icons.Sparkles />
                    ) : (
                      <Icons.EditSparkles />
                    )
                  }
                  suffixIcon={<Icons.ChevronDown />}
                  style={{ pointerEvents: "none" }}
                >
                  {useCase.mode === "edit" ? "Edit Image" : "Enhance Image"}
                </Button>
              </Tooltip>

              <Tooltip content="Use this preset" size="small">
                <IconButton size="small" onClick={onSelect}>
                  <Icons.ArrowRight />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </div>
      </Box>
    </div>
  );
};

// Static categories array to prevent recreation on each render
const CATEGORIES: Array<UseCase["category"]> = [
  "background",
  "showcase",
  "branding",
  "creative",
];

const ModalExploreUseCases: React.FC = React.memo(() => {
  const {
    isUseCasesModalOpen: isModalOpen,
    closeUseCasesModal,
    applyUseCase,
  } = usePhotoStudio();

  const categoryInfo = getCategoryInfo();

  // Get all image paths that need preloading
  const useCaseImages = useMemo(() => {
    const images = CATEGORIES.flatMap((category: UseCase["category"]) =>
      getUseCasesByCategory(category)
    )
      .map((useCase: UseCase) => getUseCaseImage(useCase.image))
      .filter(Boolean); // Filter out empty strings

    return images;
  }, []); // Empty dependency array since CATEGORIES is static

  // Preload all use case images
  useImagePreloader(useCaseImages);

  // State to track expanded categories
  const [expandedCategories, setExpandedCategories] = useState<
    Set<UseCase["category"]>
  >(new Set());

  // Helper function to toggle category expansion
  const toggleCategoryExpansion = useCallback(
    (category: UseCase["category"]) => {
      setExpandedCategories((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(category)) {
          newSet.delete(category);
        } else {
          newSet.add(category);
        }
        return newSet;
      });
    },
    []
  );

  const handleOnClose = useCallback(() => {
    closeUseCasesModal();
  }, [closeUseCasesModal]);

  const handleUseCaseSelect = useCallback(
    (useCase: UseCase) => {
      applyUseCase(useCase);
      // Note: applyUseCase now handles modal closing and timing
    },
    [applyUseCase]
  );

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
    <StudioModalBase isOpen={isModalOpen} showBackdrop={false}>
      {/* Close Button */}
      <Box position="absolute" right={0} top={0} padding="SP3" zIndex={199}>
        <Tooltip content="Close" placement="left" enterDelay={500}>
          <IconButton onClick={handleOnClose}>
            <Icons.Dismiss />
          </IconButton>
        </Tooltip>
      </Box>
      <Box
        direction="vertical"
        width="100%"
        maxHeight="100%"
        align="center"
        position="relative"
        overflow="auto"
        padding="SP6"
        borderRadius={"0 0 8px 8px"}
        backgroundColor="D70"
      // backgroundColor="rgba(255, 255, 255, 0.92)"
      // background="linear-gradient(90deg,rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 25%, rgba(255, 255, 255, 1) 75%, rgba(255, 255, 255, 0) 100%)"
      >
        {/* Modal Content */}
        <Box
          direction="vertical"
          gap="SP6"
          width="100%"
          minWidth={"600px"}
          maxWidth="920px"
        >
          {/* Header */}
          <Box direction="vertical" gap="SP1">
            <Heading size="extraLarge">Explore What You Can Create</Heading>
            <Text size="medium">
              Choose from 40 professionally crafted use cases across 4
              categories
            </Text>
          </Box>

          {/* Category Sections */}
          {CATEGORIES.map((category: UseCase["category"]) => {
            const useCasesInCategory = getUseCasesByCategory(category);
            const info = categoryInfo[category];
            const isExpanded = expandedCategories.has(category);
            const displayedUseCases = isExpanded
              ? useCasesInCategory
              : useCasesInCategory.slice(0, 6);
            const hasMore = useCasesInCategory.length > 6;

            return (
              <Box
                key={category}
                direction="vertical"
                gap="SP4"
                marginBottom="SP4"
              >
                {/* Category Header */}

                <Divider />
                <Box
                  direction="vertical"
                  gap="SP1"
                  marginTop={"SP4"}
                  marginBottom={"SP2"}
                >
                  <Box verticalAlign="middle" gap="SP1">
                    <Heading size="medium">{info.title}</Heading>
                    <Badge size="small" skin="standard">
                      {info.count}
                    </Badge>
                  </Box>
                  <Text size="small">{info.description}</Text>
                </Box>

                {/* Use Cases Grid for this category */}
                <Layout cols={2} gap="SP6">
                  {displayedUseCases.map((useCase: UseCase) => (
                    <UseCaseCard
                      key={useCase.id}
                      useCase={useCase}
                      onSelect={() => handleUseCaseSelect(useCase)}
                    />
                  ))}
                </Layout>

                {hasMore && (
                  <Box align="center">
                    <Button
                      size="small"
                      priority="secondary"
                      onClick={() => toggleCategoryExpansion(category)}
                      suffixIcon={
                        isExpanded ? <Icons.ChevronUp /> : <Icons.ChevronDown />
                      }
                    >
                      {isExpanded
                        ? `Show less`
                        : `View all ${info.count} templates`}
                    </Button>
                  </Box>
                )}
              </Box>
            );
          })}

          {/* Footer Info */}

          <SectionHelper
            showPrefixIcon
            prefixIcon={<Icons.InfoCircle />}
            skin="standard"
            fullWidth
            size="small"
          >
            These prompts are a starting point — you can always tweak them to
            match your vision!
          </SectionHelper>
        </Box>
      </Box>
    </StudioModalBase>
  );
});

export default ModalExploreUseCases;
