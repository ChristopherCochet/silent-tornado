"use client";

import { User } from "@/interfaces/User";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { ReactNode } from "react";
import { Header } from "./Header";

interface LayoutProps {
	noMainPadding?: boolean;
	children: ReactNode;
	me?: User;
}

export function Layout(props: LayoutProps) {
	const { noMainPadding, children, me } = props;

	return (
		<Box id="layout">
			<CssBaseline enableColorScheme />
			<Header me={me} />
			<Box
				sx={{
					minWidth: 0,
					...(!noMainPadding && { padding: 1 }),
				}}
			>
				{children}
			</Box>
		</Box>
	);
}
