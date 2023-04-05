import { AppShell } from "@/components/AppShell";
import { useAuthContext } from "@/context";

export default function UserSettings() {
	const { me } = useAuthContext();

	return <AppShell currentPage="user-settings"></AppShell>;
}
