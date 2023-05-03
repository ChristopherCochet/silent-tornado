"use client";
import { createTheme } from "@mui/material";
import { green, grey } from "@mui/material/colors";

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
