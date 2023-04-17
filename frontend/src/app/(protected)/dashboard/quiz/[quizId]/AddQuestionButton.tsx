"use client";

import { useCreateQuestion } from "@/services/question";
import { Add } from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";

type Props = {
	quizId: number;
};

const AddQuestionButton = (props: Props) => {
	const { quizId } = props;

	const { createQuestion, isLoading } = useCreateQuestion(quizId);

	const handleClick = () => {
		createQuestion();
	};

	return (
		<div>
			<LoadingButton
				variant="contained"
				startIcon={<Add />}
				onClick={handleClick}
				disabled={isLoading}
				loading={isLoading}
			>
				Add Question
			</LoadingButton>
		</div>
	);
};

export default AddQuestionButton;
