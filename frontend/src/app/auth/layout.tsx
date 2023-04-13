import { getMe } from "@/services/service";
import { redirect } from "next/navigation";

export default async function AuthLayout({ children }) {
	const { me } = await getMe();

	if (me) {
		redirect("/");
	}

	return <section>{children}</section>;
}
