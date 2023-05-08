"use client";

import DrawerLayout, { SidebarOption } from "@/app/(components)/DrawerLayout";
import { User } from "@/interfaces/User";
import CompanyIcon from "@mui/icons-material/Business";
import HomeIcon from "@mui/icons-material/Home";
import SettingsIcon from "@mui/icons-material/Settings";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";
import { LogoutButton } from "./settings/LogoutButton";

type Props = {
	children: ReactNode;
	me: User;
};

const Layout = (props: Props) => {
	const { children, me } = props;
	const urlPrefix = "/dashboard";

	const options: SidebarOption[] = [
		{
			title: "Home",
			url: urlPrefix,
			icon: <HomeIcon />,
		},
		{
			title: "My Company",
			url: `${urlPrefix}/company`,
			icon: <CompanyIcon />,
		},
		{
			title: "Settings",
			url: `${urlPrefix}/settings`,
			icon: <SettingsIcon />,
		},
	];

	const headerComponent = (
		<>
			<Stack alignItems="center" spacing={1} sx={{ mb: 2 }}>
				<Avatar
					sx={{
						width: 48,
						height: 48,
						bgcolor: (theme) => theme.palette.secondary.light,
					}}
				/>
				<Stack alignItems="center">
					<Typography variant="h6">{me.name}</Typography>
					<Typography variant="body2" color="text.secondary">
						{/* To be replaced with me.role */}
						Admin
					</Typography>
				</Stack>
				<LogoutButton size="small" />
			</Stack>
			<Divider />
		</>
	);

	return (
		<DrawerLayout headerComponent={headerComponent} options={options}>
			{children}
		</DrawerLayout>
	);
};

export default Layout;
