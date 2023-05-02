"use client";

import { useNavigation } from "@/hooks";
import { logout } from "@/services/auth.client";
import LogoutIcon from "@mui/icons-material/Logout";
import { Button } from "@mui/material";

export const LogoutButton = () => {
	const router = useNavigation();

	const handleClickLogout = async () => {
		await logout().then(() => router.refresh());
	};

	return (
		<Button
			onClick={handleClickLogout}
			variant="outlined"
			color="error"
			startIcon={<LogoutIcon />}
		>
			Logout
		</Button>
	);
};
