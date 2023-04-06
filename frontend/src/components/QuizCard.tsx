import { Quiz } from "@/interfaces/Quiz";
import { Card } from "@mui/material";

type Props = {
	quiz: Quiz;
};

export const QuizCard = (props: Props) => {
	const { quiz } = props;

	return <Card>{quiz.title}</Card>;
};
