import { SidebarOption } from "@/app/(components)/AppShell";
import DrawerLayout from "@/app/(components)/DrawerLayout";
import {
	Business as CompanyIcon,
	Home as HomeIcon,
	Settings as SettingsIcon,
} from "@mui/icons-material";
import { ReactNode } from "react";

type Props = {
	children: ReactNode;
};

const Layout = (props: Props) => {
	const { children } = props;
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

	return <DrawerLayout options={options}>{children}</DrawerLayout>;
};

export default Layout;
