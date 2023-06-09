"use client";
import { blue, green, grey } from "@mui/material/colors";
import createTheme from "@mui/material/styles/createTheme";
import { mainFont } from "./fonts";

export const theme = createTheme({
	typography: {
		fontFamily: mainFont.style.fontFamily,
	},
	palette: {
		background: {
			default: grey[100],
		},
		primary: {
			main: blue[600],
		},
		secondary: {
			main: green[600],
		},
	},
});
