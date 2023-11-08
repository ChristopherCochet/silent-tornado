"use client";
import { darken } from "@mui/material/styles";
import createTheme from "@mui/material/styles/createTheme";
import { mainFont } from "./fonts";

// default colors
export const colors = {
  appBar: "#142D45",
  primary: "#00D396",
  secondary: "#0A806D",
  error: "#f44336",
  warning: "#ff9800",
  info: "#2196f3",
  success: "#4caf50",
  paperLight: "#fff",
  paperDark: "#0A1929",
};

let theme = createTheme({
  typography: {
    fontFamily: mainFont.style.fontFamily,
  },
  palette: {
    primary: {
      main: colors.primary,
    },
    secondary: {
      main: colors.secondary,
    },
    background: {
      paper: colors.paperLight,
      default: darken(colors.paperLight, 0.05),
    },
    success: {
      main: colors.success,
    },

    warning: {
      main: colors.warning,
    },
    error: {
      main: colors.error,
    },
  },
  shape: { borderRadius: 8 },
});

export { theme };
