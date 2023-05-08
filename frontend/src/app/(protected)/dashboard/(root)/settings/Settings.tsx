"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks";
import { User } from "@/interfaces/User";
import mutateFetch from "@/utils/mutateFetch";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import { useTransition } from "react";

type Props = {
	user: User;
};

const Settings = (props: Props) => {
	const { user } = props;

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const defaultValues = {
		...user,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			await mutateFetch(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/user/${user.id}`,
				{
					data: { ...defaultValues, ...data },
					headers: {
						"Content-Type": "application/json",
					},
					method: "PUT",
					credentials: "include",
				}
			);
			startTransition(() => {
				router.refresh();
			});
		},
		mode: "onChange",
	});

	return (
		<Card>
			<CardHeader title="User settings" />
			<CardContent>
				<Stack spacing={2}>
					<TextFieldController
						fullWidth
						name="name"
						control={control}
						label="Full name"
					/>
					<TextFieldController
						fullWidth
						name="email"
						control={control}
						label="Email"
						disabled
					/>
				</Stack>
			</CardContent>
		</Card>
	);
};

export default Settings;
