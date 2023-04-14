"use client";
import { AppShell } from "@/components/AppShell";
import {
	Home as HomeIcon,
	Quiz as QuizIcon,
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
		title: "Quiz",
		url: "/dashboard/quiz",
		icon: <QuizIcon />,
	},
	{
		title: "User Settings",
		url: "/dashboard/user/settings",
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
