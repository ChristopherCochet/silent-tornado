"use client";
import { useWindowSize } from "@/hooks/window";
import { User } from "@/interfaces/User";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import { styled } from "@mui/material/styles";
import clsx from "clsx";
import { ReactNode, useState } from "react";
import { Header } from "./Header";

const PREFIX = "DrawerLayout";
const drawerWidth = 240;

const classes = {
	root: `${PREFIX}-root`,
	menuButton: `${PREFIX}-menuButton`,
	hide: `${PREFIX}-hide`,
	drawer: `${PREFIX}-drawer`,
	drawerMobile: `${PREFIX}-drawerMobile`,
	drawerPaper: `${PREFIX}-drawerPaper`,
	drawerPaperMobile: `${PREFIX}-drawerPaperMobile`,
	drawerHeader: `${PREFIX}-drawerHeader`,
	contentPadding: `${PREFIX}-contentPadding`,
	content: `${PREFIX}-content`,
	contentShift: `${PREFIX}-contentShift`,
};

const StyledBox = styled(Box)(({ theme }) => ({
	[`&.${classes.root}`]: {
		display: "flex",
		flexDirection: "column",
	},

	[`& .${classes.menuButton}`]: {
		marginRight: theme.spacing(2),
	},

	[`& .${classes.hide}`]: {
		display: "none",
	},

	[`& .${classes.drawer}`]: {
		width: drawerWidth,
		flexShrink: 0,
	},

	[`& .${classes.drawerPaper}`]: {
		width: drawerWidth,
		borderLeft: "none",
		borderTop: "none",
		marginTop: 0.2,
	},

	[`& .${classes.drawerHeader}`]: {
		display: "flex",
		alignItems: "center",
		padding: theme.spacing(0, 1),
		justifyContent: "flex-end",
	},

	[`& .${classes.contentPadding}`]: {
		padding: theme.spacing(1),
	},

	[`& .${classes.content}`]: {
		minWidth: 0,
		minHeight: 0,
		display: "flex",
		flexDirection: "column",
		flexGrow: 1,
		transition: theme.transitions.create("margin", {
			easing: theme.transitions.easing.sharp,
			duration: theme.transitions.duration.leavingScreen,
		}),
		marginLeft: 0,
	},

	[`& .${classes.contentShift}`]: {
		transition: theme.transitions.create("margin", {
			easing: theme.transitions.easing.easeOut,
			duration: theme.transitions.duration.enteringScreen,
		}),
		marginLeft: drawerWidth,
	},
}));

export interface DrawerMenuProps<MenuItemType> {
	selected?: MenuItemType;
}

export interface DrawerLayoutProps<MenuItemType> {
	noScrolling?: boolean;
	noMainPadding?: boolean;
	component: React.ComponentType<DrawerMenuProps<MenuItemType>>;
	selected?: MenuItemType;
	children?: ReactNode;
	menuProps?: any;
	me?: User;
}

export function DrawerLayout<MenuItemType>(
	props: DrawerLayoutProps<MenuItemType>
) {
	const {
		children,
		component: DrawerMenu,
		noScrolling,
		noMainPadding = false,
		selected,
		menuProps,
		me,
	} = props;

	const [drawerOpen, setDrawerOpen] = useState(false);
	const windowSize = useWindowSize();

	return (
		<StyledBox
			className={classes.root}
			sx={noScrolling ? windowSize : undefined}
		>
			<CssBaseline enableColorScheme />
			<Header me={me} onDrawerOpen={() => setDrawerOpen(true)} />
			<Box sx={{ display: { sm: "block", xs: "none" } }}>
				{DrawerMenu && (
					<Drawer
						className={classes.drawer}
						variant="permanent"
						anchor="left"
						classes={{
							paper: classes.drawerPaper,
						}}
					>
						<Toolbar />
						<DrawerMenu selected={selected} {...menuProps} />
					</Drawer>
				)}
				<Box
					component="main"
					className={clsx(classes.content, classes.contentShift, {
						[classes.contentPadding]: !noMainPadding,
					})}
				>
					<Box className={classes.drawerHeader} />
					{children}
				</Box>
			</Box>
			<Box sx={{ display: { sm: "none", xs: "block" } }}>
				{DrawerMenu && (
					<Drawer
						className={classes.drawerMobile}
						anchor="left"
						open={drawerOpen}
						onClose={() => setDrawerOpen(false)}
						classes={{
							paper: classes.drawerPaperMobile,
						}}
					>
						<Toolbar />
						<DrawerMenu selected={selected} {...menuProps} />
					</Drawer>
				)}
				<Box
					component="main"
					className={clsx(classes.content, {
						[classes.contentPadding]: !noMainPadding,
					})}
				>
					<Box className={classes.drawerHeader} />
					{children}
				</Box>
			</Box>
		</StyledBox>
	);
}
