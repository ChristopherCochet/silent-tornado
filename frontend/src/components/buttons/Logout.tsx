"use client";
import { buttonMessages as msgs } from "@/components/buttons";
import { useNavigation } from "@/hooks/navigation";
import { useToast } from "@/hooks/toast";
import { logout } from "@/services/user.client";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import { useMutation } from "@tanstack/react-query";
import { useState, useTransition } from "react";
import { ConfirmationDialog } from "../ConfirmationDialog";

type Props = {
  onMenuClose?: () => void;
};

const Logout = (props: Props) => {
  const { onMenuClose } = props;
  const [_, startTransition] = useTransition();
  const { showSuccessToast, showErrorToast } = useToast();
  const [confirmLogoutDialogOpen, setConfirmLogoutDialogOpen] = useState(false);
  const router = useNavigation();

  const { mutateAsync } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      showSuccessToast(msgs.logout.dialog.toast.success);
      startTransition(() => {
        router.refresh();
      });
    },
    onError: () => {
      showErrorToast(msgs.logout.dialog.toast.error);
    },
    onSettled: () => {
      setConfirmLogoutDialogOpen(false);
      if (onMenuClose) {
        onMenuClose();
      }
    },
  });

  const handleLogout = async () => {
    await mutateAsync();
  };

  return (
    <>
      <MenuItem
        onClick={() => {
          setConfirmLogoutDialogOpen(true);
        }}
      >
        <ListItemIcon>
          <ExitToAppIcon />
        </ListItemIcon>
        <ListItemText primary={msgs.logout.title} />
      </MenuItem>
      <ConfirmationDialog
        open={confirmLogoutDialogOpen}
        title={msgs.logout.dialog.title}
        message={msgs.logout.dialog.message}
        onCancel={() => {
          setConfirmLogoutDialogOpen(false);
          if (onMenuClose) {
            onMenuClose();
          }
        }}
        onContinue={handleLogout}
        careful
      />
    </>
  );
};

export default Logout;
