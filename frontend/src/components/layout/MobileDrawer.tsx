"use client";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import { DrawerLayoutProps } from "./DrawerLayout";

interface Props extends DrawerLayoutProps<any> {
  drawerWidth: number;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const MobileDrawer = (props: Props) => {
  const {
    children,
    component: DrawerMenu,
    noMainPadding = false,
    selected,
    menuProps,
    drawerWidth,
    drawerOpen,
    setDrawerOpen,
  } = props;

  return (
    <>
      {DrawerMenu && (
        <Drawer
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
            },
          }}
          anchor="left"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          variant="temporary"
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
          marginLeft: 0,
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
