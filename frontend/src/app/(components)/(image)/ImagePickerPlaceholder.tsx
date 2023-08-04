"use client";

import AddAPhotoIcon from "@mui/icons-material/AddAPhoto";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import "react-image-crop/dist/ReactCrop.css";
import { AspectRatioBox } from "./AspectRatioBox";

type Props = {
  size: {
    width: number;
    height: number;
  };
  placeholderImageUrl?: string;
  placeholderText?: string;
  color?: "default" | "primary" | "secondary";
  circular?: boolean;
  disabled?: boolean;
  openFilePicker?: () => void;
  aspectRatio?: number;
};

const ImagePickerPlaceholder = (props: Props) => {
  const {
    placeholderImageUrl,
    placeholderText,
    color = "text",
    circular,
    disabled,
    openFilePicker,
    aspectRatio = 1,
    size,
  } = props;

  if (!placeholderImageUrl) {
    return (
      <AspectRatioBox
        ratio={aspectRatio}
        circular={circular}
        disabled={disabled}
        onClick={openFilePicker}
        color={color}
      >
        <AddAPhotoIcon
          sx={{
            color,
            mr: 1,
            fontSize: "48px",
          }}
        />
        {placeholderText && (
          <Typography
            variant="h6"
            sx={{
              color,
              marginLeft: 2,
            }}
          >
            {placeholderText}
          </Typography>
        )}
      </AspectRatioBox>
    );
  }

  return (
    <Box
      sx={(theme) => ({
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        borderRadius: circular ? "50%" : `${theme.shape.borderRadius}px`,
        cursor: disabled ? "default" : "pointer",
        border: "2px dashed",
        "&:hover": {
          backgroundColor: disabled
            ? "transparent"
            : theme.palette.action.hover,
        },
        overflow: "hidden",
      })}
    >
      <Image
        src={placeholderImageUrl}
        alt="Placeholder"
        width={size.width}
        height={size.height}
        onClick={openFilePicker}
      />{" "}
    </Box>
  );
};

export default ImagePickerPlaceholder;
