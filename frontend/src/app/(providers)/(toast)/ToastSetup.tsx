"use client";

import { useToast } from "@/hooks/toast";
import Close from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import { SnackbarProvider } from "notistack";
import { ReactNode } from "react";

const PREFIX = "SnackbarItem";

const classes = {
  variantSuccess: `${PREFIX}-variantSuccess`,
  variantError: `${PREFIX}-variantError`,
  variantWarning: `${PREFIX}-variantWarning`,
  variantInfo: `${PREFIX}-variantInfo`,
};

const StyledSnackbarProvider = styled(SnackbarProvider)(({ theme }) => {
  return {
    [`&.${classes.variantSuccess}`]: {
      backgroundColor: theme.palette.success.main,
    },
    [`&.${classes.variantError}`]: {
      backgroundColor: theme.palette.error.main,
    },
    [`&.${classes.variantWarning}`]: {
      backgroundColor: theme.palette.warning.main,
    },
    [`&.${classes.variantInfo}`]: {
      backgroundColor: theme.palette.info.main,
    },
  };
});

type Props = {
  children: ReactNode;
};

function SnackbarCloseButton({ snackbarKey }) {
  const { closeToast } = useToast();
  return (
    <IconButton
      onClick={() => closeToast(snackbarKey)}
      size="small"
      color="inherit"
    >
      <Close />
    </IconButton>
  );
}

const ToastSetup = (props: Props) => {
  const { children } = props;
  return (
    <StyledSnackbarProvider
      maxSnack={3}
      autoHideDuration={2000}
      anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      action={(snackbarKey) => (
        <SnackbarCloseButton snackbarKey={snackbarKey} />
      )}
    >
      {children}
    </StyledSnackbarProvider>
  );
};

export default ToastSetup;
