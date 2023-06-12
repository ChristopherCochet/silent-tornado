import { getMe } from "@/services/auth";
import DashboardLayout from "./DashboardLayout";

export default async function DashboardRootLayout({ children }) {
	const me = await getMe();
	return <DashboardLayout me={me}>{children}</DashboardLayout>;
}
