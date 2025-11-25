import React from "react";
import { Box, ModalProps } from "@wix/design-system"; // Replace with your UI library
import classes from "./StudioModalBase.module.scss"; // Import your styles

interface StudioModalBaseProps extends ModalProps {
  isOpen: boolean;
  children: React.ReactNode;
  showBackdrop?: boolean; // New prop to control backdrop visibility
}

const StudioModalBase: React.FC<StudioModalBaseProps> = ({
  isOpen,
  children,
  showBackdrop = true,
}) => {
  if (!isOpen) return null;
  return (
    <Box
      className={`${classes["studio-modal-base-container"]} ${
        showBackdrop ? classes["studio-modal-base-backdrop"] : ""
      }`}
    >
      {children}
    </Box>
  );
};

export default StudioModalBase;
