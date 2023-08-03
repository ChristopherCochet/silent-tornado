import DeleteIcon from "@mui/icons-material/Delete";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import { useState } from "react";
import { ConfirmationDialog } from "../ConfirmationDialog";
import { ImagePickerClasses, ImagePickerPropsClasses } from "./ImagePicker";
import t from "./translations";

type Props = {
  circular?: boolean;
  title?: string;
  disabled?: boolean;
  classes?: ImagePickerClasses;
  propsClasses?: ImagePickerPropsClasses;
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
    classes,
    propsClasses,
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
      alignItems={circular ? "center" : "center"}
      className={clsx(
        classes?.overlay,
        circular && classes?.overlayCircle,
        propsClasses?.imageOverlay
      )}
      onClick={onClick}
    >
      {title && (
        <Grid item>
          <Typography variant="h6" className={classes?.title}>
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
