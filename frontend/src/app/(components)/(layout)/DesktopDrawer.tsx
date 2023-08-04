"use client";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import { DrawerLayoutProps } from "./DrawerLayout";

interface Props extends DrawerLayoutProps<any> {
  drawerWidth: number;
}

const MobileDrawer = (props: Props) => {
  const {
    children,
    component: DrawerMenu,
    noMainPadding = false,
    selected,
    menuProps,
    drawerWidth,
  } = props;

  return (
    <>
      {DrawerMenu && (
        <Drawer
          sx={{
            width: drawerWidth,
            flexShrink: 0,
          }}
          variant="permanent"
          anchor="left"
          PaperProps={{
            sx: {
              width: drawerWidth,
              borderLeft: "none",
              borderTop: "none",
              marginTop: 0.2,
            },
          }}
        >
          <Toolbar />
          <DrawerMenu selected={selected} {...menuProps} />
        </Drawer>
      )}
      <Box
        component="main"
        sx={(theme) => ({
          minWidth: 0,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          transition: theme.transitions.create("margin", {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          marginLeft: `${drawerWidth}px`,
          ...(!noMainPadding && {
            padding: theme.spacing(1),
          }),
        })}
      >
        <Box
          sx={(theme) => ({
            display: "flex",
            alignItems: "center",
            padding: theme.spacing(0, 1),
            justifyContent: "flex-end",
          })}
        />
        {children}
      </Box>
    </>
  );
};

export default MobileDrawer;
