"use client";
import { DrawerLayout } from "@/app/(components)/(layout)/DrawerLayout";
import { User } from "@/interfaces/User";
import DashboardSidebar from "./DashboardSidebar";

type Props = {
	children: React.ReactNode;
	me?: User;
};

const DashboardLayout = (props: Props) => {
	const { children, me } = props;

	return (
		<DrawerLayout me={me} component={DashboardSidebar} menuProps={{ me }}>
			{children}
		</DrawerLayout>
	);
};

export default DashboardLayout;
