import { DrawerLayout } from "@/components/DrawerLayout";
import { useMe } from "@/services";
import { Card, CardContent } from "@mui/material";

export default function Home() {
	const { me } = useMe();

	return <DrawerLayout></DrawerLayout>;
}
