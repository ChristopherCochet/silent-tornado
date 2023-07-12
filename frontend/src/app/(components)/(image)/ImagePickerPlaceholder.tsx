"use client";

import AddAPhotoIcon from "@mui/icons-material/AddAPhoto";
import Typography from "@mui/material/Typography";
import useTheme from "@mui/material/styles/useTheme";
import clsx from "clsx";
import Image from "next/image";
import "react-image-crop/dist/ReactCrop.css";
import { AspectRatioBox } from "./AspectRatioBox";
import { ImagePickerClasses, ImagePickerPropsClasses } from "./ImagePicker";

type Props = {
  style?: React.CSSProperties;
  placeholderImageUrl?: string;
  placeholderText?: string;
  color?: "default" | "primary" | "secondary";
  circular?: boolean;
  classes?: ImagePickerClasses;
  propsClasses?: ImagePickerPropsClasses;
  disabled?: boolean;
  openFilePicker?: () => void;
  aspectRatio?: number;
};

const ImagePickerPlaceholder = (props: Props) => {
  const {
    style,
    placeholderImageUrl,
    placeholderText,
    color = "text",
    circular,
    classes,
    propsClasses,
    disabled,
    openFilePicker,
    aspectRatio = 1,
  } = props;

  const theme = useTheme();

  const getThemeColor = () => {
    switch (color) {
      case "primary":
        return theme.palette.primary.main;
      case "secondary":
        return theme.palette.secondary.main;
      default:
        return theme.palette.text.primary;
    }
  };

  if (!placeholderImageUrl) {
    return (
      <AspectRatioBox
        ratio={aspectRatio}
        className={clsx(
          circular ? classes?.placeholderCircle : classes?.placeholderRect,
          propsClasses?.placeholder,
          { [classes?.placeholderDisabled!]: disabled }
        )}
        onClick={openFilePicker}
        style={{
          borderColor: getThemeColor(),
        }}
      >
        <AddAPhotoIcon
          className={classes?.placeholderIcon}
          sx={{
            color: getThemeColor(),
            mr: 1,
          }}
        />
        {placeholderText && (
          <Typography
            variant="h6"
            className={clsx(
              classes?.placeholderText,
              propsClasses?.placeholderText
            )}
            sx={{
              color: getThemeColor(),
            }}
          >
            {placeholderText}
          </Typography>
        )}
      </AspectRatioBox>
    );
  }

  return (
    <Image
      src={placeholderImageUrl}
      alt="Placeholder"
      width={style?.width as number}
      height={style?.height as number}
      className={clsx(
        circular ? classes?.placeholderCircle : classes?.placeholderRect,
        propsClasses?.placeholder,
        { [classes?.placeholderDisabled!]: disabled }
      )}
      onClick={openFilePicker}
    />
  );
};

export default ImagePickerPlaceholder;
