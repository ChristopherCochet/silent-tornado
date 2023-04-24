"use client";

import QuestionCard from "@/app/(protected)/dashboard/quiz/[quizId]/(question)/QuestionCard";
import { Quiz } from "@/interfaces/Quiz";
import { Stack } from "@mui/material";
import SubmitQuizCard from "./SubmitQuizCard";

type Props = {
	quiz: Quiz;
};

const DoQuiz = (props: Props) => {
	const { quiz } = props;
	const { questions = [] } = quiz;

	return (
		<Stack spacing={2}>
			{questions.map((question, index) => (
				<QuestionCard question={question} key={`question_${index}`} />
			))}
			<SubmitQuizCard quiz={quiz} />
		</Stack>
	);
};

export default DoQuiz;
