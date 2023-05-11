"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SwitchController } from "@/app/(components)/(input)/SwitchController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import CopyToClipboardButton from "@/app/(components)/CopyToClipboardButton";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import mutateFetch from "@/utils/mutateFetch";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import { useTransition } from "react";
import UploadBgImage from "./UploadBgImage";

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
			await mutateFetch(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/quiz/${quiz.id}`,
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
						disabled
						InputProps={{
							endAdornment: (
								<CopyToClipboardButton text={quiz.slug} />
							),
						}}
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
					<UploadBgImage quiz={quiz} />
				</Stack>
			</CardContent>
		</Card>
	);
};
