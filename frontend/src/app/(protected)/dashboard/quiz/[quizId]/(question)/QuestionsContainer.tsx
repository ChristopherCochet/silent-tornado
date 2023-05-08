"use client";

import { Quiz } from "@/interfaces/Quiz";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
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

export const QuestionsContainerSkeleton = () => {
	return (
		<Stack spacing={2}>
			{[...Array(5)].map((_, index) => (
				<Skeleton key={index} variant="rectangular" height={300} />
			))}
		</Stack>
	);
};

export default QuestionsContainer;
