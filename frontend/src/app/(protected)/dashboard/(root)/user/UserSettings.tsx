"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { User } from "@/interfaces/User";
import { updateMe } from "@/services/user.client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import { useTransition } from "react";

type Props = {
	user: User;
};

const UserSettings = (props: Props) => {
	const { user } = props;

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();
	const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

	const defaultValues = {
		...user,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			try {
				await updateMe(user.id, data);
				showSuccessSnackbar("User updated");
				startTransition(() => {
					router.refresh();
				});
			} catch (err) {
				console.log(err);
				showErrorSnackbar("Error updating user");
			}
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

export default UserSettings;
