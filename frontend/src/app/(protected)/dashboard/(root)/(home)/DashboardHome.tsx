"use client";

import { PageHeading } from "@/app/(components)/PageHeading";
import { Quiz } from "@/interfaces/Quiz";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import AddQuizButton from "./AddQuizButton";
import DashboardQuizzesEmpty from "./DashboardQuizzesEmpty";
import QuizContainer from "./QuizContainer";

interface Props {
	quizzes: Quiz[];
	quizzesCap: number;
}

export const DashboardHome = (props: Props) => {
	const { quizzes, quizzesCap } = props;

	const hasQuizzes = quizzes && quizzes.length > 0;
	const quizzesCapExceeded = quizzesCap === 0 && quizzes.length >= quizzesCap;

	return (
		<Stack
			spacing={1}
			sx={{
				width: "100%",
			}}
		>
			<PageHeading
				title="Quizzes"
				description={`The quizzes you have created are displayed here. You have created ${
					quizzes.length
				} out of
					${
						quizzesCap + quizzes.length
					} quizzes. If you exceed the limit, you will not be able to create more quizzes before you delete some.`}
			/>

			{quizzesCapExceeded && (
				<Alert
					severity="warning"
					variant="outlined"
					sx={{
						width: "100%",
					}}
				>
					You have reached the maximum number of quizzes you can
					create. Please delete some quizzes to create more.
				</Alert>
			)}

			{hasQuizzes ? (
				<Stack spacing={1}>
					<QuizContainer quizzes={quizzes} />
					{!quizzesCapExceeded && <AddQuizButton size="large" />}
				</Stack>
			) : (
				<DashboardQuizzesEmpty />
			)}
		</Stack>
	);
};
