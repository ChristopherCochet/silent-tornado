"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Question } from "@/interfaces/Question";
import { QuestionOption } from "@/interfaces/QuestionOption";
import { Quiz } from "@/interfaces/Quiz";
import { updateQuestion } from "@/services/question.client";
import { moveQuestionOptionToIndex } from "@/services/questionOptions.client";
import {
	DragDropContext,
	Droppable,
	OnDragEndResponder,
} from "@hello-pangea/dnd";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import { useEffect, useState, useTransition } from "react";
import AddQuestionOptionButton from "../(questionOptions)/AddQuestionOptionButton";
import EditQuestionOptionListItem from "../(questionOptions)/EditQuestionOptionListItem";
import QuestionNavigator from "./QuestionNavigator";

type Props = {
	quiz: Quiz;
	question: Question;
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
};

const EditQuestionCard = (props: Props) => {
	const { quiz, question, activeStep, setActiveStep, totalSteps } = props;
	const [options, setOptions] = useState<QuestionOption[]>(
		question?.options || []
	);

	const [isPending, startTransition] = useTransition();
	const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

	const router = useNavigation();

	const defaultValues = {
		...question,
	};

	const onSave = async (data: Partial<Question>) => {
		try {
			await updateQuestion(question?.id, data);
			startTransition(() => {
				router.refresh();
				showSuccessSnackbar("Question updated successfully");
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

	const reorderOptions = (
		list: QuestionOption[],
		startIndex: number,
		endIndex: number
	) => {
		const result = Array.from(list);
		const [removed] = result.splice(startIndex, 1);
		result.splice(endIndex, 0, removed);

		return result;
	};

	const onDragEnd: OnDragEndResponder = async (result) => {
		if (!result.destination) {
			return;
		}

		if (result.destination.index === result.source.index) {
			return;
		}

		// Reordering for optimistic response
		const newOptions = reorderOptions(
			options,
			result.source.index,
			result.destination.index
		);

		setOptions(newOptions);

		try {
			await moveQuestionOptionToIndex(
				result.draggableId,
				result.destination.index
			);
			startTransition(() => {
				router.refresh();
				showSuccessSnackbar(
					`Question option ${result.draggableId} moved to position ${result.destination?.index} successfully`
				);
			});
		} catch (error) {
			showErrorSnackbar(
				`Failed to move question option ${result.draggableId} to position ${result.destination?.index}`
			);
		}
	};

	useEffect(() => {
		reset(defaultValues);
		setOptions(question?.options || []);
	}, [question?.id]);

	return (
		<Card>
			<CardActions>
				<QuestionNavigator
					quiz={quiz}
					activeStep={activeStep}
					setActiveStep={setActiveStep}
					totalSteps={totalSteps}
				/>
			</CardActions>
			<CardContent sx={{ px: 4 }}>
				<Stack spacing={1} width="100%">
					<TextFieldController
						control={control}
						name="text"
						label="Question text"
						multiline
						minRows={3}
						sx={{
							mr: 8,
						}}
					/>
					<DragDropContext onDragEnd={onDragEnd}>
						<Droppable droppableId="options">
							{(provided) => (
								<List
									{...provided.droppableProps}
									ref={provided.innerRef}
								>
									{options.map((option, index) => (
										<EditQuestionOptionListItem
											key={option.id}
											option={option}
											index={index}
										/>
									))}
									{provided.placeholder}
								</List>
							)}
						</Droppable>
					</DragDropContext>

					<AddQuestionOptionButton question={question} />
				</Stack>
			</CardContent>
		</Card>
	);
};

export default EditQuestionCard;
