"use client";

import { useNavigation } from "@/hooks";
import { logout } from "@/services/auth.client";
import LogoutIcon from "@mui/icons-material/Logout";
import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
} from "@mui/material";
import { useState } from "react";

export const LogoutButton = () => {
	const router = useNavigation();
	const [open, setOpen] = useState(false);

	const handleClickLogout = async () => {
		await logout().then(() => router.refresh());
	};

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outlined"
				color="error"
				startIcon={<LogoutIcon />}
			>
				Logout
			</Button>
			<Dialog
				open={open}
				onClose={() => {
					setOpen(false);
				}}
			>
				<DialogTitle id="alert-dialog-title">Logout</DialogTitle>
				<DialogContent>Are you sure you want to logout?</DialogContent>
				<DialogActions>
					<Button
						onClick={() => {
							setOpen(false);
						}}
					>
						Cancel
					</Button>
					<Button
						onClick={handleClickLogout}
						color="error"
						variant="outlined"
					>
						Logout
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};
