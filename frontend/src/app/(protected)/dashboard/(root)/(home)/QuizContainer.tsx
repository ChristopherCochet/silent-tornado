import { Quiz } from "@/interfaces/Quiz";
import Stack from "@mui/material/Stack";
import QuizCard from "./QuizCard";

type Props = {
	quizzes: Quiz[];
};

const QuizContainer = (props: Props) => {
	const { quizzes = [] } = props;

	return (
		<Stack
			direction={{ xs: "column", md: "row" }}
			spacing={{ xs: 1, sm: 2 }}
		>
			{quizzes.map((quiz) => {
				return <QuizCard key={quiz.id} quiz={quiz} />;
			})}
		</Stack>
	);
};

export default QuizContainer;
