"use client";
import { AppShell } from "@/components/AppShell";
import {
	Business as CompanyIcon,
	Home as HomeIcon,
	Settings as SettingsIcon,
} from "@mui/icons-material";
import { ReactNode } from "react";

const options = [
	{
		title: "Home",
		url: "/dashboard",
		icon: <HomeIcon />,
	},
	{
		title: "My Company",
		url: "/dashboard/company",
		icon: <CompanyIcon />,
	},
	{
		title: "Settings",
		url: "/dashboard/settings",
		icon: <SettingsIcon />,
	},
];

interface Props {
	children?: ReactNode;
}

const DrawerLayout = (props: Props) => {
	const { children } = props;

	return <AppShell options={options}>{children}</AppShell>;
};

export default DrawerLayout;
