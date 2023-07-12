import DeleteIcon from "@mui/icons-material/Delete";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import clsx from "clsx";

type Props = {
  circular?: boolean;
  title?: string;
  disabled?: boolean;
  classes?: any;
  propsClasses?: any;
  onClick?: () => void;
  onDelete?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
};

const ImagePickerOverlay = (props: Props) => {
  const {
    circular,
    title,
    disabled,
    classes,
    propsClasses,
    onClick,
    onDelete,
  } = props;

  return (
    <Grid
      container
      direction={circular ? "column" : "row"}
      justifyContent={
        circular ? "flex-end" : title ? "space-between" : "flex-end"
      }
      alignItems={circular ? "center" : "center"}
      className={clsx(
        classes.overlay,
        circular && classes.overlayCircle,
        propsClasses?.imageOverlay
      )}
      onClick={onClick}
    >
      {title && (
        <Grid item>
          <Typography variant="h6" className={classes.title}>
            {title}
          </Typography>
        </Grid>
      )}
      <Grid item>
        <IconButton
          color="inherit"
          name="delete"
          disabled={disabled}
          onClick={onDelete}
          size="large"
        >
          <DeleteIcon />
        </IconButton>
      </Grid>
    </Grid>
  );
};

export default ImagePickerOverlay;
