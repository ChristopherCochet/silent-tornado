"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import { useNavigation } from "@/hooks/navigation";
import { Submission } from "@/interfaces/Submission";
import { submitQuiz } from "@/services/submission.client";
import Send from "@mui/icons-material/Send";
import LoadingButton from "@mui/lab/LoadingButton";
import Stack from "@mui/material/Stack";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

type Props = {
	submission: Submission;
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
	handleStepChange: (step: number) => void;
};

const SubmitQuizCard = (props: Props) => {
	const {
		submission,
		activeStep,
		setActiveStep,
		totalSteps,
		handleStepChange,
	} = props;

	const [isLoading, setIsLoading] = useState(false);
	const [isPending, startTransition] = useTransition();
	const router = useNavigation();

	const isMutating = isLoading || isPending;

	const defaultValues = {
		...submission,
	};

	const { control, handleSubmit, watch } = useForm<Partial<Submission>>({
		defaultValues,
	});

	const onSubmit = async (data: Submission) => {
		setIsLoading(true);
		await submitQuiz(submission.id, data);
		setIsLoading(false);
		startTransition(() => {
			router.refresh();
			router.hardReload();
		});
	};
	return (
		<StepperCard
			title={"Submit Quiz"}
			activeStep={activeStep}
			setActiveStep={handleStepChange}
			totalSteps={totalSteps}
			hideProgressBar
			rightAction={
				<LoadingButton
					loading={isMutating}
					disabled={
						!watch("email") ||
						isMutating ||
						!!submission.email ||
						!!submission.submittedDate
					}
					type="submit"
					variant="contained"
					startIcon={<Send />}
					form={"submit-quiz-form"}
				>
					Submit
				</LoadingButton>
			}
			cardProps={{
				sx(theme) {
					return {
						[theme.breakpoints.up("sm")]: {
							width: "70%",
						},
						width: "100%",
					};
				},
			}}
		>
			<form id={"submit-quiz-form"} onSubmit={handleSubmit(onSubmit)}>
				<Stack spacing={1}>
					<EmailAddressController
						control={control}
						name="email"
						label="Email"
						required={true}
						fullWidth
					/>
				</Stack>
			</form>
		</StepperCard>
	);
};

export default SubmitQuizCard;
