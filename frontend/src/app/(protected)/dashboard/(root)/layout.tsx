import { getMe } from "@/services/auth";
import Layout from "./Layout.client";

export default async function DashboardLayout({ children }) {
	const me = await getMe();
	return <Layout me={me}>{children}</Layout>;
}
