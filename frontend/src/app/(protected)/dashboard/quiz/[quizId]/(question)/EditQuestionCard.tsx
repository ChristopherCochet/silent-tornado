"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import StepperNextButton from "@/app/(components)/(stepper)/StepperNextButton";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Question } from "@/interfaces/Question";
import { updateQuestion } from "@/services/question.client";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import { useEffect, useTransition } from "react";
import AddQuestionOptionButton from "../(questionOptions)/AddQuestionOptionButton";
import EditQuestionOptionListItem from "../(questionOptions)/EditQuestionOptionListItem";
import AddQuestionButton from "./AddQuestionButton";

type Props = {
	question: Question;
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
};

const EditQuestionCard = (props: Props) => {
	const { question, activeStep, setActiveStep, totalSteps } = props;
	const options = question?.options || [];

	const [isPending, startTransition] = useTransition();
	const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

	const router = useNavigation();

	const defaultValues = {
		...question,
	};

	const onSave = async (data: Partial<Question>) => {
		try {
			await updateQuestion(question?.id, data);
			showSuccessSnackbar("Question updated successfully");
			startTransition(() => {
				router.refresh();
			});
		} catch (error) {
			showErrorSnackbar("Failed to update question");
		}
	};

	const { control, reset } = useAutosaveForm({
		defaultValues,
		onSave,
		mode: "onChange",
	});

	useEffect(() => {
		reset(defaultValues);
	}, [question?.id]);

	return (
		<StepperCard
			title={`Question ${activeStep}`}
			activeStep={activeStep}
			setActiveStep={setActiveStep}
			totalSteps={totalSteps}
			rightAction={
				activeStep === totalSteps - 1 ? (
					<AddQuestionButton
						quizId={question?.quizId}
						size="medium"
						onClickAdd={() => setActiveStep(activeStep + 1)}
					/>
				) : (
					<StepperNextButton
						activeStep={activeStep}
						setActiveStep={setActiveStep}
						totalSteps={totalSteps}
					/>
				)
			}
		>
			<Stack spacing={1}>
				<TextFieldController
					control={control}
					name="text"
					label="Question Text"
					multiline
					minRows={3}
				/>
				<List>
					{options.map((option) => (
						<EditQuestionOptionListItem
							key={option.id}
							option={option}
						/>
					))}
				</List>
				<AddQuestionOptionButton question={question} />
			</Stack>
		</StepperCard>
	);
};

export default EditQuestionCard;
