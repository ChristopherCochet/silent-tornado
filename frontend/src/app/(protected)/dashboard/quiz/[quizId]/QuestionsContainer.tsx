"use client";

import { Quiz } from "@/interfaces/Quiz";
import { Stack } from "@mui/material";
import AddQuestionButton from "./AddQuestionButton";
import QuestionList from "./QuestionList";

type Props = {
	quiz: Quiz;
};

const QuestionsContainer = (props: Props) => {
	const { quiz } = props;

	const { id: quizId, questions = [] } = quiz;

	return (
		<Stack spacing={2}>
			<QuestionList questions={questions} />
			<AddQuestionButton quizId={quizId} />
		</Stack>
	);
};

export default QuestionsContainer;
