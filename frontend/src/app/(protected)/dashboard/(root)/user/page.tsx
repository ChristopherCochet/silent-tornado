import { getMe } from "@/services/auth";
import { Metadata } from "next";
import { useRouter } from "next/navigation";
import UserSettings from "./UserSettings";

export const metadata: Metadata = {
	title: "User settings",
};

export default async function UserSettingsPage() {
	const me = await getMe();
	const router = useRouter();
	if (!me) {
		router.push("/auth/login");
		return;
	}
	return <UserSettings user={me} />;
}
