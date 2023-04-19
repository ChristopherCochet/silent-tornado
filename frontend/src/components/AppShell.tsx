"use client";

import { useNavigation } from "@/hooks";

import {
	Box,
	CssBaseline,
	Drawer,
	List,
	ListItemButton,
	ListItemIcon,
	ListItemText,
} from "@mui/material";
import { ReactNode } from "react";

const drawerWidth = 240;

type Option = {
	title: string;
	url: string;
	icon: ReactNode;
};

interface Props {
	children?: ReactNode;
	options: Option[];
}

export function AppShell(props: Props) {
	const { children, options } = props;
	const router = useNavigation();

	return (
		<Box sx={{ display: "flex" }}>
			<CssBaseline />
			<Drawer
				variant="permanent"
				sx={{
					width: drawerWidth,
					flexShrink: 0,
					[`& .MuiDrawer-paper`]: {
						width: drawerWidth,
						boxSizing: "border-box",
					},
				}}
			>
				<Box sx={{ overflow: "auto" }}>
					<List>
						{options.map((option) => (
							<ListItemButton
								key={option.title}
								onClick={() => router.push(option.url)}
								selected={router.pathName === option.url}
							>
								<ListItemIcon>{option.icon}</ListItemIcon>
								<ListItemText primary={option.title} />
							</ListItemButton>
						))}
					</List>
				</Box>
			</Drawer>
			<Box component="main" sx={{ flexGrow: 1, p: 3, height: "100vh" }}>
				{children}
			</Box>
		</Box>
	);
}
