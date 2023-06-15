"use client";

import { ImagePicker } from "@/app/(components)/(image)/ImagePicker";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import CopyToClipboardButton from "@/app/(components)/CopyToClipboardButton";
import { PageHeading } from "@/app/(components)/PageHeading";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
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
import FormHelperText from "@mui/material/FormHelperText";
import Stack from "@mui/material/Stack";
import { useTransition } from "react";
import { Tiers } from "./Tiers";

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

export const QuizSettings = (props: Props) => {
	const { quiz } = props;

	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

	const aspectRatio =
		config.image.sizes.thumbnail.width /
		config.image.sizes.thumbnail.height;

	const defaultValues = {
		...quiz,
	};

	const onSave = async (data: Partial<Quiz>) => {
		try {
			await updateQuiz(quiz.id, data);
			showSuccessSnackbar("Quiz updated successfully");
			startTransition(() => {
				router.refresh();
			});
		} catch (error) {
			showErrorSnackbar("Failed to update quiz");
		}
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave,
		mode: "onChange",
	});

	return (
		<Stack spacing={1}>
			<PageHeading
				title="Quiz settings"
				description="Update your quiz settings here"
			/>
			<Card>
				<CardHeader title="Settings" />
				<CardContent>
					<Stack spacing={2}>
						<TextFieldController
							control={control}
							name="title"
							label="Title"
							required
							helperText="This is the title of your quiz"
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
							FormHelperTextProps={{
								disabled: false,
							}}
							helperText="This is the unchangeable slug of you quiz. It identifies your quiz in the URL."
						/>
						<div>
							<StyledDesktopImagePicker
								imageUrl={quiz?.backgroundImageUrl}
								placeholderText={"Upload background image"}
								onPickImage={async (image, crop) => {
									const formData = new FormData();
									const { unit, ...rest } = crop;
									formData.append(
										"crop",
										JSON.stringify(rest)
									);
									formData.append(
										"background_image",
										image,
										"image.png"
									);
									await uploadQuizBackground(
										quiz.id,
										formData
									);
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
							<FormHelperText
								sx={{
									marginX: "14px",
								}}
							>
								This is the background image of your quiz.
							</FormHelperText>
						</div>
					</Stack>
				</CardContent>
			</Card>
			<Tiers quiz={quiz} />
		</Stack>
	);
};
