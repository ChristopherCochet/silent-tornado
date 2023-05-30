"use client";

import { ImagePicker } from "@/app/(components)/(image)/ImagePicker";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import CopyToClipboardButton from "@/app/(components)/CopyToClipboardButton";
import { config } from "@/config";
import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import {
	deleteQuizBackground,
	updateQuiz,
	uploadQuizBackground,
} from "@/services/quiz.client";
import styled from "@emotion/styled";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import { useTransition } from "react";

type Props = {
	quiz: Quiz;
};

const PREFIX = "QuizSettings";

const classes = {
	placeholder: `${PREFIX}-placeholder`,
};

const StyledDesktopImagePicker = styled(ImagePicker)(() => ({
	[`& .${classes.placeholder}`]: {
		...config.image.sizes.thumbnail,
	},
}));

export const Settings = (props: Props) => {
	const { quiz } = props;

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const aspectRatio =
		config.image.sizes.thumbnail.width /
		config.image.sizes.thumbnail.height;

	const defaultValues = {
		...quiz,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			await updateQuiz(quiz.id, data);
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

					<StyledDesktopImagePicker
						imageUrl={quiz?.backgroundImageUrl}
						placeholderText={"Upload background image"}
						onPickImage={async (image, crop) => {
							const formData = new FormData();
							const { unit, ...rest } = crop;
							formData.append("crop", JSON.stringify(rest));
							formData.append(
								"background_image",
								image,
								"image.png"
							);
							await uploadQuizBackground(quiz.id, formData);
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
						aspectRatio={aspectRatio}
						style={{
							...config.image.sizes.thumbnail,
						}}
					/>
				</Stack>
			</CardContent>
		</Card>
	);
};
