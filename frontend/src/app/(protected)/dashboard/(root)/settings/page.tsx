import { getMe } from "@/services/auth";
import { Metadata } from "next";
import Settings from "./Settings";

export const metadata: Metadata = {
	title: "User settings",
};

export default async function UserSettingsPage() {
	const me = await getMe();
	return <Settings user={me} />;
}
