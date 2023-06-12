import { Quiz } from "@/interfaces/Quiz";
import Grid from "@mui/material/Grid";
import QuizCard from "./QuizCard";

type Props = {
	quizzes: Quiz[];
};

const QuizContainer = (props: Props) => {
	const { quizzes = [] } = props;

	return (
		<Grid container spacing={1}>
			{quizzes.map((quiz) => {
				return (
					<Grid key={quiz.id} item xs={12} md={6} lg={4}>
						<QuizCard quiz={quiz} />
					</Grid>
				);
			})}
		</Grid>
	);
};

export default QuizContainer;
