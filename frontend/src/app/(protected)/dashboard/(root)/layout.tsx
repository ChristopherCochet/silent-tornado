import { Layout } from "@/app/(components)/(layout)/Layout";
import { getMe } from "@/services/auth";

export default async function DashboardLayout({ children }) {
	const me = await getMe();
	return <Layout me={me}>{children}</Layout>;
}
