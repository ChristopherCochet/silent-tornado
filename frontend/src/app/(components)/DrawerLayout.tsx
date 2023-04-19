"use client";
import { AppShell, SidebarOption } from "@/app/(components)/AppShell";
import { ReactNode } from "react";

interface Props {
	children?: ReactNode;
	options: SidebarOption[];
}

const DrawerLayout = (props: Props) => {
	const { children, options } = props;

	return <AppShell options={options}>{children}</AppShell>;
};

export default DrawerLayout;
