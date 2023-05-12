"use client";

import { ImagePicker } from "@/app/(components)/(image)/ImagePicker";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SwitchController } from "@/app/(components)/(input)/SwitchController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import CopyToClipboardButton from "@/app/(components)/CopyToClipboardButton";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import {
	deleteQuizBackground,
	uploadQuizBackground,
} from "@/services/quiz.client";
import performMutation from "@/utils/performMutation";
import styled from "@emotion/styled";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import { useState, useTransition } from "react";

type Props = {
	quiz: Quiz;
};

const PREFIX = "QuizSettings";

const classes = {
	placeholder: `${PREFIX}-placeholder`,
	placeholderMobile: `${PREFIX}-placeholderMobile`,
};

const StyledDesktopImagePicker = styled(ImagePicker)(() => ({
	[`& .${classes.placeholder}`]: {
		width: 320,
		height: 80,
	},
}));

export const Settings = (props: Props) => {
	const { quiz } = props;

	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const defaultValues = {
		...quiz,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			await performMutation(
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
					<StyledDesktopImagePicker
						imageUrl={quiz?.backgroundImageUrl}
						placeholderText={"Upload background image"}
						uploading={isLoading}
						onPickImage={async (image, crop) => {
							const formData = new FormData();
							formData.append("crop_data", JSON.stringify(crop));
							formData.append(
								"background_image",
								image,
								"image.png"
							);
							setIsLoading(true);
							await uploadQuizBackground(quiz.id, formData);
							setIsLoading(false);
							startTransition(() => {
								router.refresh();
							});
						}}
						onDelete={async () => {
							await deleteQuizBackground(quiz.id);
							startTransition(() => {
								router.refresh();
							});
						}}
						classes={{
							placeholder: classes.placeholder,
						}}
						aspectRatio={1}
						style={{
							height: 400,
							width: 400,
						}}
					/>
				</Stack>
			</CardContent>
		</Card>
	);
};
