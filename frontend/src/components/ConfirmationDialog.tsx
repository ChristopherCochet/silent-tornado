"use client";

import LoadingButton from "@mui/lab/LoadingButton";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

interface ConfirmationDialogProps {
  open?: boolean;
  title?: string;
  message: string;
  cancelButtonText?: string;
  continueButtonText?: string;
  onCancel?: () => void;
  onContinue?: () => void;
  onClick?: (event) => void;
  careful?: boolean;
  waiting?: boolean;
}

export function ConfirmationDialog(props: ConfirmationDialogProps) {
  const {
    open = true,
    careful = false,
    title,
    message,
    cancelButtonText = "Cancel",
    continueButtonText = "Continue",
    onCancel,
    onContinue,
    onClick,
    waiting = false,
  } = props;

  return (
    <Dialog open={open} onClose={onCancel} onClick={onClick}>
      {title && <DialogTitle>{title}</DialogTitle>}
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        {onCancel && (
          <Button onClick={onCancel} color="inherit">
            {cancelButtonText}
          </Button>
        )}

        <LoadingButton
          color={careful ? "error" : "primary"}
          variant={careful ? "outlined" : "contained"}
          onClick={onContinue}
          disabled={waiting}
          loading={waiting}
        >
          {continueButtonText}
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
