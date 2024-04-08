"use client";
import { Header } from "@/components/header";
import { useWindowSize } from "@/hooks/window";
import { User } from "@/interfaces/User";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { ReactNode, useState } from "react";
import DesktopDrawer from "./DesktopDrawer";
import MobileDrawer from "./MobileDrawer";

const drawerWidth = 240;

export interface DrawerMenuProps<MenuItemType> {
  selected?: MenuItemType;
}

export interface DrawerLayoutProps<MenuItemType> {
  noScrolling?: boolean;
  noMainPadding?: boolean;
  component: React.ComponentType<DrawerMenuProps<MenuItemType>>;
  selected?: MenuItemType;
  children?: ReactNode;
  menuProps?: any;
  me?: User;
}

export function DrawerLayout<MenuItemType>(
  props: DrawerLayoutProps<MenuItemType>
) {
  const { noScrolling, me } = props;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const windowSize = useWindowSize();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        position: "static",
        ...(noScrolling && {
          ...windowSize,
        }),
      }}
    >
      <CssBaseline enableColorScheme />
      <Header me={me} onDrawerOpen={() => setDrawerOpen(true)} />
      <Box sx={{ display: { sm: "none", xs: "block" } }}>
        <MobileDrawer
          drawerWidth={drawerWidth}
          drawerOpen={drawerOpen}
          setDrawerOpen={setDrawerOpen}
          {...props}
        />
      </Box>
      <Box sx={{ display: { sm: "block", xs: "none" } }}>
        <DesktopDrawer drawerWidth={drawerWidth} {...props} />
      </Box>
    </Box>
  );
}
