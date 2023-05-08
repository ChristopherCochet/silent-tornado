"use client";

import CssBaseline from "@mui/material/CssBaseline";
import ThemeProvider from "@mui/material/styles/ThemeProvider";
import { ReactNode } from "react";
import { NextAppDirEmotionCacheProvider } from "tss-react/next/appDir";
import { theme } from "./theme";

type Props = {
	children: ReactNode;
};

export const MuiSetup = ({ children }: Props) => {
	return (
		<>
			<CssBaseline />
			<NextAppDirEmotionCacheProvider options={{ key: "css" }}>
				<ThemeProvider theme={theme}>{children}</ThemeProvider>
			</NextAppDirEmotionCacheProvider>
		</>
	);
};
