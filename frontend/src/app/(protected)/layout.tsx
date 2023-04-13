import { getMe } from "@/services/auth";
import { redirect } from "next/navigation";

export default async function AuthLayout({ children }) {
	const { me } = await getMe();

	if (!me) {
		redirect("/auth/login");
	}

	return <section>{children}</section>;
}
