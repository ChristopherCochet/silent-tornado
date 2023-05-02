"use client";

import { Quiz } from "@/interfaces/Quiz";
import { Box, Stack } from "@mui/material";
import AddQuizButton from "./AddQuizButton";
import QuizTable from "./QuizTable";

interface Props {
	quizzes: Quiz[];
}

export const DashboardHome = (props: Props) => {
	const { quizzes } = props;

	return (quizzes || []).length ? (
		<Stack spacing={2}>
			<QuizTable quizzes={quizzes} />
			<AddQuizButton />
		</Stack>
	) : (
		<Box
			display="flex"
			alignItems="center"
			justifyContent="center"
			width="100%"
			height="100%"
		>
			<AddQuizButton size="large" />
		</Box>
	);
};
