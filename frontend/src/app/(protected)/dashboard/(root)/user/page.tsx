import { getMe } from "@/services/auth";
import { Metadata } from "next";
import UserSettings from "./UserSettings";

export const metadata: Metadata = {
	title: "User settings",
};

export default async function UserSettingsPage() {
	const me = await getMe();

	return <UserSettings user={me!} />;
}
