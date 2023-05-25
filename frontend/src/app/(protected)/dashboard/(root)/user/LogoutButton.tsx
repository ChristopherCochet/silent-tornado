"use client";

import { useNavigation } from "@/hooks";
import { logout } from "@/services/auth.client";
import LogoutIcon from "@mui/icons-material/Logout";
import Button, { type ButtonProps } from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import { useState } from "react";

interface Props extends ButtonProps {
	iconOnly?: boolean;
}

export const LogoutButton = (props: Props) => {
	const { iconOnly = false, ...rest } = props;
	const router = useNavigation();
	const [open, setOpen] = useState(false);

	const handleClickLogout = async () => {
		await logout().then(() => router.refresh());
	};

	return (
		<>
			{iconOnly ? (
				<IconButton onClick={() => setOpen(true)} color="error">
					<LogoutIcon />
				</IconButton>
			) : (
				<Button
					onClick={() => setOpen(true)}
					variant="outlined"
					color="error"
					startIcon={<LogoutIcon />}
					{...rest}
				>
					Logout
				</Button>
			)}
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
