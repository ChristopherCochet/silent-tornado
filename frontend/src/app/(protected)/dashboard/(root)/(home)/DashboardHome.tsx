"use client";

import { PageHeading } from "@/app/(components)/PageHeading";
import { Quiz } from "@/interfaces/Quiz";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddQuizButton from "./AddQuizButton";
import QuizContainer from "./QuizContainer";

interface Props {
	quizzes: Quiz[];
}

export const DashboardHome = (props: Props) => {
	const { quizzes } = props;

	const hasQuizzes = (quizzes || []).length > 0;

	return (
		<Stack spacing={1}>
			{/* <QuizTable quizzes={quizzes} /> */}
			<PageHeading
				title="Quizzes"
				description="The quizzes you have created are displayed here."
			/>
			{hasQuizzes ? (
				<>
					<QuizContainer quizzes={quizzes} />
					<AddQuizButton />
				</>
			) : (
				<Box
					display="flex"
					alignItems="center"
					justifyContent="center"
					width="100%"
					height="100%"
				>
					<Stack spacing={3} alignItems="center" textAlign="center">
						<Typography variant="h5" color="text.secondary">
							Welcome to Leadspotr! Create your first quiz to get
							started.
						</Typography>
						<AddQuizButton size="large" />
					</Stack>
				</Box>
			)}
		</Stack>
	);
};
