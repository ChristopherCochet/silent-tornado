"use client";
import { green, grey } from "@mui/material/colors";
import createTheme from "@mui/material/styles/createTheme";

export const theme = createTheme({
	palette: {
		background: {
			default: grey[100],
		},
		secondary: {
			main: green[800],
		},
	},
});
