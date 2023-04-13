"use client";

import { useNavigation } from "@/hooks";
import {
	Home as HomeIcon,
	Quiz as QuizIcon,
	Settings as SettingsIcon,
} from "@mui/icons-material";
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

type CurrentPage = "home" | "quiz" | "user-settings";

interface Props {
	children?: ReactNode;
	currentPage?: CurrentPage;
}

const options = [
	{
		title: "Home",
		slug: "home",
		url: "/dashboard/",
		icon: <HomeIcon />,
	},
	{
		title: "Quiz",
		slug: "quiz",
		url: "/dashboard/quiz",
		icon: <QuizIcon />,
	},
	{
		title: "User Settings",
		slug: "user-settings",
		url: "/dashboard/user/settings",
		icon: <SettingsIcon />,
	},
];

export function AppShell(props: Props) {
	const { children, currentPage = "home" } = props;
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
				{/* <Toolbar /> */}
				<Box sx={{ overflow: "auto" }}>
					<List>
						{options.map((option) => (
							<ListItemButton
								key={option.title}
								onClick={() => router.push(option.url)}
								selected={currentPage === option.slug}
							>
								<ListItemIcon>{option.icon}</ListItemIcon>
								<ListItemText primary={option.title} />
							</ListItemButton>
						))}
					</List>
				</Box>
			</Drawer>
			<Box component="main" sx={{ flexGrow: 1, p: 3 }}>
				{/* <Toolbar /> */}
				{children}
			</Box>
		</Box>
	);
}
