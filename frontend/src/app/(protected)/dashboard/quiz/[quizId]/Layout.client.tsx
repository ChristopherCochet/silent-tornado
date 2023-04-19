"use client";
import { SidebarOption } from "@/app/(components)/AppShell";
import DrawerLayout from "@/app/(components)/DrawerLayout";
import { useNavigation } from "@/hooks";
import {
	Home as HomeIcon,
	Settings as SettingsIcon,
	Book as SubmissionIcon,
	FormatListNumbered as TierIcon,
} from "@mui/icons-material";
import { ReactNode } from "react";

interface Props {
	children: ReactNode;
}

const Layout = (props: Props) => {
	const { children } = props;
	const { params } = useNavigation();

	const urlPrefix = `/dashboard/quiz/${params.quizId}`;

	const options: SidebarOption[] = [
		{
			title: "Questions",
			url: urlPrefix,
			icon: <HomeIcon />,
		},
		{
			title: "Tiers",
			url: `${urlPrefix}/tiers`,
			icon: <TierIcon />,
		},
		{
			title: "Submissions",
			url: `${urlPrefix}/submissions`,
			icon: <SubmissionIcon />,
		},
		{
			title: "Settings",
			url: `${urlPrefix}/settings`,
			icon: <SettingsIcon />,
		},
	];

	return <DrawerLayout options={options}>{children}</DrawerLayout>;
};

export default Layout;
