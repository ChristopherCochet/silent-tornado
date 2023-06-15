"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SwitchController } from "@/app/(components)/(input)/SwitchController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import StepperNextButton from "@/app/(components)/(stepper)/StepperNextButton";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import { updateQuiz } from "@/services/quiz.client";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { useState, useTransition } from "react";
import AddQuestionButton from "./AddQuestionButton";

type Props = {
	quiz: Quiz;
	companyLogo: string;
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
};

const EditIntroductionCard = (props: Props) => {
	const { quiz, activeStep, setActiveStep, totalSteps, companyLogo } = props;
	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();
	const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

	const isMutating = isLoading || isPending;

	const defaultValues = {
		...quiz,
	};

	const onSave = async (data: Partial<Quiz>) => {
		try {
			setIsLoading(true);
			await updateQuiz(quiz.id, data);
			setIsLoading(false);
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
		<StepperCard
			title="Introduction"
			activeStep={activeStep}
			setActiveStep={setActiveStep}
			totalSteps={totalSteps}
			leftAction={null}
			hideProgressBar
			rightAction={
				(quiz?.questions || []).length ? (
					<StepperNextButton
						activeStep={activeStep}
						setActiveStep={setActiveStep}
						totalSteps={totalSteps}
					/>
				) : (
					<AddQuestionButton
						quizId={quiz.id}
						size="medium"
						variant="text"
						onClickAdd={() => setActiveStep(1)}
					/>
				)
			}
		>
			<Stack spacing={1}>
				{companyLogo && (
					<>
						<Box
							sx={{
								...config.image.sizes.logo,
								position: "relative",
								alignSelf: "center",
								borderRadius: 2,
								overflow: "hidden",
								...(!quiz?.showCompanyLogo && {
									border: "0.5px solid",
								}),
							}}
						>
							{isMutating ? (
								<Skeleton
									variant="rounded"
									width="100%"
									height="100%"
								/>
							) : quiz?.showCompanyLogo ? (
								<Image
									src={companyLogo}
									alt="Company logo"
									fill
									style={{
										objectFit: "cover",
										overflow: "hidden",
									}}
								/>
							) : (
								<Box
									sx={{
										display: "flex",
										justifyContent: "center",
										alignItems: "center",
										textAlign: "center",
										height: "100%",
									}}
								>
									<Typography
										variant="body2"
										color="text.secondary"
									>
										Check the switch below to show company
										logo here
									</Typography>
								</Box>
							)}
						</Box>
						<Box sx={{ alignSelf: "center" }}>
							<SwitchController
								control={control}
								name="showCompanyLogo"
								label="Show company logo"
							/>
						</Box>{" "}
					</>
				)}

				<TextFieldController
					control={control}
					name="introduction"
					label="Introduction"
					multiline
					minRows={4}
				/>
			</Stack>
		</StepperCard>
	);
};

export default EditIntroductionCard;
