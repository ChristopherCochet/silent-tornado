import { getMe } from "@/services/auth";
import Settings from "./Settings";

export default async function UserSettingsPage() {
	const { me } = await getMe();
	return <Settings user={me} />;
}
