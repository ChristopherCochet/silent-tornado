"use client";

import { LogoutButton } from "@/components/buttons";
import { headerMessages as msgs } from "@/components/header";
import NameAvatar from "@/components/layout/NameAvatar";
import { useNavigation } from "@/hooks/navigation";
import { User } from "@/interfaces/User";
import DomainIcon from "@mui/icons-material/Domain";
import PersonIcon from "@mui/icons-material/Person";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";

export interface HeaderMenuProps {
  me?: User;
}

const HeaderMenu = (props: HeaderMenuProps) => {
  const { me } = props;
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const isMenuOpen = Boolean(anchorEl);
  const router = useNavigation();

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  if (!me) {
    return null;
  }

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
        <NameAvatar name={me?.name} />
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
            <NameAvatar name={me?.name} />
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
            router.push("/dashboard/users");
            setAnchorEl(null);
          }}
        >
          <ListItemIcon>
            <PersonIcon />
          </ListItemIcon>
          <ListItemText primary={msgs.menu.personalSettings} />
        </MenuItem>
        {me?.company && (
          <MenuItem
            onClick={() => {
              router.push("/dashboard/companies");
              setAnchorEl(null);
            }}
          >
            <ListItemIcon>
              <DomainIcon />
            </ListItemIcon>
            <ListItemText primary={msgs.menu.companySettings} />
          </MenuItem>
        )}
        <Divider />

        <LogoutButton onMenuClose={handleMenuClose} />
      </Menu>
    </>
  );
};

export default HeaderMenu;
