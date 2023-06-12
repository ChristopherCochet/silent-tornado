"use client";
import { darken } from "@mui/material";
import createTheme from "@mui/material/styles/createTheme";
import { mainFont } from "./fonts";

// default colors
export const colors = {
	appBar: "#17215C",
	primary: "#1C9EFF",
	secondary: "#FF520D",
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
		mode: "dark",
		primary: {
			main: colors.primary,
		},
		secondary: {
			main: colors.secondary,
		},
		background: {
			paper: colors.paperDark,
			default: darken(colors.paperDark, 0.2),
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
