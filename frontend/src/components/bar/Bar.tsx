"use client";
import { User } from "@/interfaces/User";
import AppBar, { AppBarProps } from "@mui/material/AppBar";
import useTheme from "@mui/material/styles/useTheme";

export interface BarProps extends AppBarProps {
  me?: User;
}

const Bar = (props: BarProps) => {
  const { me, sx, ...rest } = props;
  const theme = useTheme();

  const appBarColor = theme.palette.primary.main;
  const backgroundColor = appBarColor;
  const appBarContrastColor = theme.palette.getContrastText(appBarColor);

  return (
    <AppBar
      {...rest}
      sx={{
        backgroundColor: backgroundColor,
        backgroundImage: "none",
        color: appBarContrastColor,
        zIndex: theme.zIndex.drawer + 1,
        border: "none",
        ...sx,
      }}
    />
  );
};

export default Bar;
