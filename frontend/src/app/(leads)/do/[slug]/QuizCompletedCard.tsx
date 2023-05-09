"use client";

import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const QuizCompletedCard = (props: Props) => {
	const { quiz, submission } = props;
	return (
		<Card>
			<CardContent>
				<Typography>Congrats, you have completed the quiz!</Typography>
			</CardContent>
			<CardActions></CardActions>
		</Card>
	);
};

export default QuizCompletedCard;
