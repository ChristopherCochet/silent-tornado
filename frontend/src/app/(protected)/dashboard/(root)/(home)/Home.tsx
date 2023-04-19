"use client";

import { Quiz } from "@/interfaces/Quiz";
import { Stack } from "@mui/material";
import AddQuizButton from "./AddQuizButton";
import QuizTable from "./QuizTable";

interface Props {
	quizzes: Quiz[];
}

export const Home = (props: Props) => {
	const { quizzes } = props;

	return (
		<Stack spacing={2}>
			<QuizTable quizzes={quizzes} />
			<AddQuizButton />
		</Stack>
	);
};
