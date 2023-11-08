"use client";

import DeleteIcon from "@mui/icons-material/Delete";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { ConfirmationDialog } from "../ConfirmationDialog";
import t from "./translations";

type Props = {
  circular?: boolean;
  title?: string;
  disabled?: boolean;
  onClick?: () => void;
  onDelete?: () => Promise<void>;
  setImage: (image: File | undefined) => void;
  setIsLoading: (isLoading: boolean) => void;
};

const ImagePickerOverlay = (props: Props) => {
  const {
    circular,
    title,
    disabled,
    onClick,
    setImage,
    setIsLoading,
    onDelete,
  } = props;

  const [confirmDeleteImageOpen, setConfirmDeleteImageOpen] = useState(false);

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

  return (
    <Grid
      container
      direction={circular ? "column" : "row"}
      justifyContent={
        circular ? "flex-end" : title ? "space-between" : "flex-end"
      }
      alignItems="center"
      sx={(theme) => ({
        background: "rgba(0, 0, 0, 0.2)",
        position: "absolute",
        bottom: 0,
        left: 0,
        padding: 0,
        margin: 0,
        width: "100%",
        height: circular ? "50%" : "100%",
        color: "white",
        zIndex: 100,
        borderRadius: circular ? "50%" : `${theme.shape.borderRadius}px`,
        ...(circular && {
          borderBottomLeftRadius: "100% 200%",
          borderBottomRightRadius: "100% 200%",
          borderBottomColor: "transparent",
          borderLeftColor: "transparent",
        }),
      })}
      onClick={onClick}
    >
      {title && (
        <Grid item>
          <Typography variant="h6" sx={{ paddingLeft: 1 }}>
            {title}
          </Typography>
        </Grid>
      )}
      <Grid item>
        <IconButton
          color="inherit"
          name="delete"
          disabled={disabled}
          onClick={handleClickDeleteImage}
          size="large"
        >
          <DeleteIcon />
        </IconButton>
        {/* Delete image confirmation dialog */}
        <ConfirmationDialog
          open={confirmDeleteImageOpen}
          title={t.image.deleteDialog.title}
          message={t.image.deleteDialog.message}
          onCancel={() => setConfirmDeleteImageOpen(false)}
          onContinue={handleDeleteImage}
          careful
        />
      </Grid>
    </Grid>
  );
};

export default ImagePickerOverlay;
