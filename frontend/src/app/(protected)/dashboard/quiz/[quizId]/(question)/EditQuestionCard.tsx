"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import { useNavigation } from "@/hooks";
import { Question } from "@/interfaces/Question";
import { updateQuestion } from "@/services/question.client";
import { List } from "@mui/material";
import Stack from "@mui/material/Stack";
import { useTransition } from "react";
import AddQuestionOptionButton from "../(questionOptions)/AddQuestionOptionButton";
import EditQuestionOptionListItem from "../(questionOptions)/EditQuestionOptionListItem";

type Props = {
	question: Question;
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
};

const EditQuestionCard = (props: Props) => {
	const { question, activeStep, setActiveStep, totalSteps } = props;
	const { text, options } = question;

	console.log(activeStep, totalSteps);

	const [isPending, startTransition] = useTransition();

	const router = useNavigation();

	const defaultValues = {
		text,
	};

	const { control } = useAutosaveForm({
		defaultValues,
		onSave: async (data) => {
			await updateQuestion(question.id, data);
			startTransition(() => {
				router.refresh();
			});
		},
		mode: "onChange",
	});

	return (
		<StepperCard
			title="Question"
			activeStep={activeStep}
			setActiveStep={setActiveStep}
			totalSteps={totalSteps}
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
