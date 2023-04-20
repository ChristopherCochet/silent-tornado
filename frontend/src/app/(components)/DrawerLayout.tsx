"use client";
import { AppShell, SidebarOption } from "@/app/(components)/AppShell";
import { ReactNode } from "react";

interface Props {
	children?: ReactNode;
	options: SidebarOption[];
	showBackButton?: boolean;
}

const DrawerLayout = (props: Props) => {
	const { children, options, showBackButton } = props;

	return (
		<AppShell options={options} showBackButton={showBackButton}>
			{children}
		</AppShell>
	);
};

export default DrawerLayout;
