import { getMe } from "@/services/auth";

import { redirect } from "next/navigation";
import DrawerLayout from "./DrawerLayout";

export default async function AuthLayout({ children }) {
	const { me } = await getMe();

	if (!me) {
		redirect("/auth/login");
	}

	return <DrawerLayout>{children}</DrawerLayout>;
}
