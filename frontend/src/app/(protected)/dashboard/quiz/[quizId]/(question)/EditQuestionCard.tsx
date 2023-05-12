"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import { useNavigation } from "@/hooks";
import { Question } from "@/interfaces/Question";
import performMutation from "@/utils/performMutation";
import { List } from "@mui/material";
import Stack from "@mui/material/Stack";
import { useTransition } from "react";
import AddQuestionOptionButton from "../(question_options)/AddQuestionOptionButton";
import EditQuestionOptionListItem from "../(question_options)/EditQuestionOptionListItem";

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
			await performMutation(
				`${process.env.NEXT_PUBLIC_BACKEND_URL_CLIENT_SIDE}/question/${question.id}`,
				{
					data,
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
