import { useAuthContext } from "@/context";
import { useNavigation } from "@/hooks";
import {
	Logout as LogoutIcon,
	Settings as SettingsIcon,
} from "@mui/icons-material";
import {
	AppBar,
	Avatar,
	Box,
	IconButton,
	ListItemIcon,
	ListItemText,
	Menu,
	MenuItem,
	Toolbar,
	Tooltip,
	Typography,
} from "@mui/material";

import { useState } from "react";

const options = [
	{ title: "Settings", icon: <SettingsIcon />, url: "/user/settings" },
	{ title: "Logout", icon: <LogoutIcon />, url: "/auth/logout" },
];
export function Navbar() {
	const { me } = useAuthContext();
	const router = useNavigation();

	const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

	const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorElUser(event.currentTarget);
	};

	const handleCloseUserMenu = () => {
		setAnchorElUser(null);
	};

	return (
		<AppBar
			position="fixed"
			sx={{
				zIndex: (theme) => theme.zIndex.drawer + 1,
			}}
		>
			<Toolbar disableGutters sx={{ marginX: 3 }}>
				<Typography
					variant="h6"
					noWrap
					component="a"
					href="/"
					sx={{
						mr: 2,
						display: { xs: "none", md: "flex" },
						fontFamily: "monospace",
						fontWeight: 700,
						letterSpacing: ".3rem",
						color: "inherit",
						textDecoration: "none",
					}}
				>
					QUIZMASTER
				</Typography>

				<Typography
					variant="h5"
					noWrap
					component="a"
					href=""
					sx={{
						mr: 2,
						display: { xs: "flex", md: "none" },
						flexGrow: 1,
						fontFamily: "monospace",
						fontWeight: 700,
						letterSpacing: ".3rem",
						color: "inherit",
						textDecoration: "none",
					}}
				>
					QUIZMASTER
				</Typography>
				<Box sx={{ flexGrow: 1 }} />

				<Box sx={{ flexGrow: 0 }}>
					<Tooltip title="Open settings">
						<IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
							<Avatar alt={me?.name}>{`${
								me?.name.split(" ")[0][0]
							}${me?.name.split(" ")[1][0]}`}</Avatar>
						</IconButton>
					</Tooltip>
					<Menu
						sx={{ mt: "45px" }}
						id="menu-appbar"
						anchorEl={anchorElUser}
						anchorOrigin={{
							vertical: "top",
							horizontal: "right",
						}}
						keepMounted
						transformOrigin={{
							vertical: "top",
							horizontal: "right",
						}}
						open={Boolean(anchorElUser)}
						onClose={handleCloseUserMenu}
					>
						{options.map((option) => (
							<MenuItem
								key={option.title}
								onClick={() => {
									router.push(option.url);
									handleCloseUserMenu();
								}}
							>
								<ListItemIcon>{option.icon}</ListItemIcon>
								<ListItemText primary={option.title} />
							</MenuItem>
						))}
					</Menu>
				</Box>
			</Toolbar>
		</AppBar>
	);
}
