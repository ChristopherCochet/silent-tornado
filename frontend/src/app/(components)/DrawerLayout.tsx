"use client";

import { useNavigation } from "@/hooks";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import { ReactNode } from "react";

import {
	Box,
	CssBaseline,
	Divider,
	Drawer,
	List,
	ListItemButton,
	ListItemIcon,
	ListItemText,
} from "@mui/material";

const drawerWidth = 240;

export type SidebarOption = {
	title: string;
	url: string;
	icon: ReactNode;
};

interface Props {
	children?: ReactNode;
	headerComponent?: ReactNode;
	footerComponent?: ReactNode;
	options: SidebarOption[];
	showBackButton?: boolean;
}

const DrawerLayout = (props: Props) => {
	const {
		children,
		options,
		showBackButton,
		headerComponent,
		footerComponent,
	} = props;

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
				{headerComponent && <Box sx={{ mt: 2 }}>{headerComponent}</Box>}
				<Box sx={{ overflow: "auto" }}>
					<List>
						{showBackButton && (
							<>
								<Divider />
								<ListItemButton
									onClick={() => router.push("/dashboard")}
								>
									<ListItemIcon>
										<ChevronLeft />
									</ListItemIcon>
									<ListItemText primary="BACK" />
								</ListItemButton>
								<Divider />
							</>
						)}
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
				{footerComponent && <Box>{footerComponent}</Box>}
			</Drawer>
			<Box
				component="main"
				sx={{ flexGrow: 1, p: 3, minHeight: "100vh" }}
			>
				{children}
			</Box>
		</Box>
	);
};

export default DrawerLayout;
