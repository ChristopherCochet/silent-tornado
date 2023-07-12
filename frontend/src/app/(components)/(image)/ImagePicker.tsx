import Skeleton from "@mui/material/Skeleton";
import styled from "@mui/material/styles/styled";
import clsx from "clsx";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { Crop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { ConfirmationDialog } from "../ConfirmationDialog";
import { ImageCropDialog } from "./ImageCropDialog";
import ImagePickerOverlay from "./ImagePickerOverlay";
import ImagePickerPlaceholder from "./ImagePickerPlaceholder";

const PREFIX = "ImagePicker";

const classes = {
  wrapper: `${PREFIX}-wrapper`,
  image: `${PREFIX}-image`,
  imageCircle: `${PREFIX}-imageCircle`,
  placeholderCircle: `${PREFIX}-placeholderCircle`,
  placeholderRect: `${PREFIX}-placeholderRect`,
  placeholderIcon: `${PREFIX}-placeholderIcon`,
  placeholderText: `${PREFIX}-placeholderText`,
  placeholderDisabled: `${PREFIX}-placeholderDisabled`,
  actionIcon: `${PREFIX}-actionIcon`,
  overlay: `${PREFIX}-overlay`,
  overlayCircle: `${PREFIX}-overlayCircle`,
  loadingOverlay: `${PREFIX}-loadingOverlay`,
  title: `${PREFIX}-title`,
};

const Root = styled("div")(({ theme }) => {
  return {
    [`&.${classes.wrapper}`]: {
      position: "relative",
      overflow: "hidden",
      display: "block",
    },
    [`& .${classes.image}`]: {
      display: "block", // removes the bottom space below image
      maxWidth: "100%",
      maxHeight: "100%",
      width: "100%",
      height: "100%",
      borderRadius: "4px",
      minWidth: "48px",
      minHeight: "48px",
    },
    [`& .${classes.imageCircle}`]: {
      borderRadius: "50%",
      display: "block", // removes the bottom space below image
      maxWidth: "100%",
      maxHeight: "100%",
      width: "100%",
      height: "100%",
      minWidth: "48px",
      minHeight: "48px",
    },
    [`& .${classes.placeholderCircle}`]: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      borderRadius: "50%",
      cursor: "pointer",
      border: "2px dashed",
      "&:hover": { backgroundColor: theme.palette.action.hover },
    },
    [`& .${classes.placeholderRect}`]: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      borderRadius: "4px",
      cursor: "pointer",
      border: "2px dashed",
      "&:hover": { backgroundColor: theme.palette.action.hover },
    },
    [`& .${classes.placeholderIcon}`]: {
      fontSize: "48px",
    },
    [`& .${classes.placeholderText}`]: {
      marginLeft: 2,
    },
    [`& .${classes.placeholderDisabled}`]: {
      cursor: "default",
      "&:hover": { backgroundColor: "transparent" },
    },
    [`& .${classes.actionIcon}`]: {
      color: "white",
      zIndex: 10,
    },
    [`& .${classes.overlay}`]: {
      background: "rgba(0, 0, 0, 0.2)",
      position: "absolute",
      bottom: 0,
      left: 0,
      padding: 0,
      margin: 0,
      width: "100%",
      height: "100%",
      color: "white",
      zIndex: 100,
    },
    [`& .${classes.overlayCircle}`]: {
      background: "rgba(0, 0, 0, 0.2)",
      borderBottomLeftRadius: "100% 200%",
      borderBottomRightRadius: "100% 200%",
      borderBottomColor: "transparent",
      borderLeftColor: "transparent",
      position: "absolute",
      bottom: 0,
      left: 0,
      padding: 0,
      margin: 0,
      width: "100%",
      height: "50%",
      color: "white",
      zIndex: 100,
    },
    [`& .${classes.loadingOverlay}`]: {
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      height: "100%",
    },

    [`& .${classes.title}`]: {
      paddingLeft: 1,
    },
  };
});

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
  /** class applied to the wrapper div */
  className?: string;
  /** style applied to the wrapper div */
  style?: React.CSSProperties;
  classes?: {
    // extra class applied to the image placeholder
    placeholder?: string;
    // extra class applied to the placeholder text
    placeholderText?: string;
    // extra class applied to the image
    image?: string;
    // extra class applied to the image overlay
    imageOverlay?: string;
  };
}

/** Component to pick images. Can upload directly and return imageId or keep images local and return Blobs */
export function ImagePicker(props: ImagePickerProps) {
  const [imageCropDialogOpen, setImageCropDialogOpen] = useState(false);
  const [confirmDeleteImageOpen, setConfirmDeleteImageOpen] = useState(false);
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
    className,
    style,
    classes: propsClasses,
    aspectRatio,
    title,
    color = "default",
  } = props;

  const handleClickDeleteImage = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    event.stopPropagation();
    setConfirmDeleteImageOpen(true);
  };

  const handleDeleteImage = async () => {
    setConfirmDeleteImageOpen(false);
    setImage(undefined);
    // call the delete handler
    if (onDelete) {
      setIsLoading(true);
      await onDelete();
      setIsLoading(false);
    }
  };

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
    return (
      <Skeleton
        variant={circular ? "circular" : "rounded"}
        width={style?.width}
        height={style?.height}
      />
    );
  }

  return (
    <Root className={clsx(classes.wrapper, className)} style={style}>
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
          <Image
            onClick={onClick}
            alt="Image"
            src={imageUrl}
            className={clsx(
              {
                [classes.image]: !circular,
                [classes.imageCircle]: circular,
              },
              propsClasses?.image
            )}
            width={style?.width as number}
            height={style?.height as number}
          />
          <ImagePickerOverlay
            circular={circular}
            classes={classes}
            propsClasses={propsClasses}
            title={title}
            onClick={onClick}
            onDelete={handleClickDeleteImage}
          />
        </>
      ) : (
        <ImagePickerPlaceholder
          style={style}
          placeholderImageUrl={placeholderImageUrl}
          placeholderText={placeholderText}
          color={color}
          circular={circular}
          classes={classes}
          propsClasses={propsClasses}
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
      {/* Delete image confirmation dialog */}
      <ConfirmationDialog
        open={confirmDeleteImageOpen}
        title={"Delete File"}
        message={"Are you sure you want to delete this file?"}
        onCancel={() => setConfirmDeleteImageOpen(false)}
        onContinue={handleDeleteImage}
        careful
      />
    </Root>
  );
}
