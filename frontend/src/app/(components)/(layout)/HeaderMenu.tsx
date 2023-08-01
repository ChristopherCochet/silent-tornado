"use client";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { User } from "@/interfaces/User";
import { logout } from "@/services/auth.client";
import DomainIcon from "@mui/icons-material/Domain";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import PersonIcon from "@mui/icons-material/Person";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState, useTransition } from "react";
import { ConfirmationDialog } from "../ConfirmationDialog";

export interface HeaderMenuProps {
  me?: User;
}

function stringAvatar(name: string) {
  if (name.split(" ").length < 2) {
    return {
      children: `${name[0]}`,
    };
  }

  return {
    children: `${name?.split(" ")[0][0]}${name?.split(" ")[1][0]}`,
  };
}

export function HeaderMenu(props: HeaderMenuProps) {
  const { me } = props;
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const isMenuOpen = Boolean(anchorEl);
  const [isPending, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();
  const [confirmLogoutDialogOpen, setConfirmLogoutDialogOpen] = useState(false);
  const router = useNavigation();

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  if (!me) {
    return null;
  }

  const handleLogout = async () => {
    try {
      await logout();
      showSuccessSnackbar("Logged out successfully");
      startTransition(() => {
        router.refresh();
      });
    } catch (error) {
      showErrorSnackbar("Failed to logout");
    }
    setConfirmLogoutDialogOpen(false);
  };

  return (
    <>
      <IconButton
        sx={{
          padding: 0,
          marginLeft: 1,
        }}
        aria-owns={isMenuOpen ? "material-appbar" : undefined}
        aria-haspopup="true"
        onClick={handleMenuOpen}
        size="large"
      >
        <Avatar
          sx={{
            bgcolor: "secondary.main",
          }}
          {...stringAvatar(me?.name)}
        />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        open={isMenuOpen}
        onClose={handleMenuClose}
        disableAutoFocusItem={true}
        MenuListProps={{
          sx: { padding: 0, width: 300, pb: 1 },
        }}
      >
        <ListItem>
          <ListItemIcon>
            <Avatar
              sx={{
                bgcolor: "secondary.main",
              }}
              {...stringAvatar(me?.name)}
            />
          </ListItemIcon>
          <ListItemText
            primary={me?.name}
            secondary={me?.company?.name}
            sx={{ overflowWrap: "break-word" }}
          />
        </ListItem>
        <Divider />

        <MenuItem
          onClick={() => {
            router.push("/dashboard/user");
            setAnchorEl(null);
          }}
        >
          <ListItemIcon>
            <PersonIcon />
          </ListItemIcon>
          <ListItemText primary={"Personal settings"} />
        </MenuItem>
        {me?.company && (
          <MenuItem
            onClick={() => {
              router.push("/dashboard/company");
              setAnchorEl(null);
            }}
          >
            <ListItemIcon>
              <DomainIcon />
            </ListItemIcon>
            <ListItemText primary={"Company settings"} />
          </MenuItem>
        )}
        <Divider />

        <MenuItem
          onClick={() => {
            setConfirmLogoutDialogOpen(true);
            setAnchorEl(null);
          }}
        >
          <ListItemIcon>
            <ExitToAppIcon />
          </ListItemIcon>
          <ListItemText primary={"Logout"} />
        </MenuItem>
      </Menu>

      <ConfirmationDialog
        open={confirmLogoutDialogOpen}
        title={"Confirm logout"}
        message={"Are you sure you want to logout?"}
        onCancel={() => setConfirmLogoutDialogOpen(false)}
        onContinue={handleLogout}
        careful
      />
    </>
  );
}
