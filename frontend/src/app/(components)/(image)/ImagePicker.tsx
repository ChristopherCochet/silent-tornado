"use client";

import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Image from "next/image";
import { useRef, useState } from "react";
import { Crop } from "react-image-crop";
import { ImageCropDialog } from "./ImageCropDialog";
import ImagePickerOverlay from "./ImagePickerOverlay";
import ImagePickerPlaceholder from "./ImagePickerPlaceholder";

interface ImagePickerProps {
  /** called when the image changes. Provides the loaded image as a Blob. */
  onPickImage?: (image: Blob, crop: Crop) => Promise<void>;
  /** called when the user presses the delete icon (only on non-circular image picker) */
  onDelete?: () => Promise<void>;
  /** onclick handler (only active when a placeholder is not shown) */
  onClick?: () => void;
  /** disables the image picker */
  disabled?: boolean;
  /** Optional title to display on top of the image (only on non-circular image picker) */
  title?: string;
  /** placeholder color */
  color?: "default" | "primary" | "secondary";
  /** the current image url */
  imageUrl?: string;
  /** image to show when this component is empty */
  placeholderImageUrl?: string;
  /** text to show when this component is empty (only if no image is provided) */
  placeholderText?: string;
  /** Whether the placeholder is a circle */
  circular?: boolean;
  /** optional fixed aspect ratio */
  aspectRatio?: number;

  size: {
    width: number;
    height: number;
  };
}

/** Component to pick images. Can upload directly and return imageId or keep images local and return Blobs */
export function ImagePicker(props: ImagePickerProps) {
  const [imageCropDialogOpen, setImageCropDialogOpen] = useState(false);
  const [image, setImage] = useState<Blob | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  // reference to the input
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    onPickImage,
    onDelete,
    onClick,
    disabled = false,
    circular = false,
    imageUrl,
    placeholderImageUrl = "",
    placeholderText = "",
    aspectRatio,
    title,
    color = "default",
    size,
  } = props;

  const handlePickImage = async (crop: Crop) => {
    setImageCropDialogOpen(false);
    if (onPickImage && image) {
      setIsLoading(true);
      await onPickImage(image, crop);
      setIsLoading(false);
    }
  };

  const handleCancelChangeImage = () => {
    setImageCropDialogOpen(false);
    setImage(undefined);
  };

  const handleChangeImage = (event) => {
    if (disabled || event.target.files.length <= 0) {
      return; // no files were selected or the picker is disabled
    }
    // store the image
    setImage(event.target.files[0]);
    // open the image cropping dialog
    setImageCropDialogOpen(true);
  };

  const openFilePicker = () => {
    if (disabled) {
      return;
    }
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.click();
    }
  };

  if (isLoading) {
    return <Skeleton variant={circular ? "circular" : "rounded"} {...size} />;
  }

  return (
    <Box
      component="div"
      sx={{
        width: size.width,
        height: size.height,
        position: "relative",
        overflow: "hidden",
        display: "block",
      }}
    >
      {/* Image input */}
      <input
        hidden
        type="file"
        ref={inputRef}
        accept=".png,.jpg,.jpeg"
        onChange={handleChangeImage}
      />
      {/* Either show image (selected or placeholder) or an upload icon */}
      {imageUrl ? (
        <>
          <Box
            sx={(theme) => ({
              display: "block", // removes the bottom space below image
              maxWidth: "100%",
              maxHeight: "100%",
              width: "100%",
              height: "100%",
              borderRadius: circular ? "50%" : `${theme.shape.borderRadius}px`,
              minWidth: "48px",
              minHeight: "48px",
              overflow: "hidden",
            })}
          >
            <Image
              onClick={onClick}
              alt="Image"
              src={imageUrl}
              width={size.width}
              height={size.height}
            />
          </Box>
          <ImagePickerOverlay
            circular={circular}
            title={title}
            onClick={onClick}
            onDelete={onDelete}
            setImage={setImage}
            setIsLoading={setIsLoading}
          />
        </>
      ) : (
        <ImagePickerPlaceholder
          size={size}
          placeholderImageUrl={placeholderImageUrl}
          placeholderText={placeholderText}
          color={color}
          circular={circular}
          disabled={disabled}
          openFilePicker={openFilePicker}
          aspectRatio={aspectRatio}
        />
      )}

      {/* image crop dialog */}
      <ImageCropDialog
        open={imageCropDialogOpen}
        onClose={handlePickImage}
        onCancel={handleCancelChangeImage}
        image={image}
        circular={circular}
        aspect={aspectRatio}
      />
    </Box>
  );
}
