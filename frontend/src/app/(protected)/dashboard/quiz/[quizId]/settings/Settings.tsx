"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SwitchController } from "@/app/(components)/(input)/SwitchController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import { Card, CardContent, CardHeader, Stack } from "@mui/material";
import { useTransition } from "react";

type Props = {
	quiz: Quiz;
};

export const Settings = (props: Props) => {
	const { quiz } = props;

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const defaultValues = {
		...quiz,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			const body = JSON.stringify({ ...defaultValues, ...data });
			console.log(body);
			await fetch(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quiz.id}`,
				{
					body,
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
			<CardHeader title="Settings" />
			<CardContent>
				<Stack spacing={2}>
					<TextFieldController
						control={control}
						name="title"
						label="Title"
					/>
					<TextFieldController
						control={control}
						name="slug"
						label="Slug"
					/>
					<TextFieldController
						control={control}
						name="introduction"
						label="Introduction"
						multiline
						minRows={4}
					/>
					<SwitchController
						control={control}
						name="showCompanyLogo"
						label="Show company logo"
					/>
				</Stack>
			</CardContent>
		</Card>
	);
};
