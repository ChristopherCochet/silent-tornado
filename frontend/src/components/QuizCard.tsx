import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import { Card, CardActionArea, CardContent, CardHeader } from "@mui/material";

type Props = {
	quiz: Quiz;
};

export const QuizCard = (props: Props) => {
	const { quiz } = props;
	const router = useNavigation();

	return (
		<Card sx={{ minWidth: 300 }}>
			<CardActionArea
				onClick={() => router.push(`/dashboard/quiz/${quiz.id}`)}
				sx={{ flexGrow: 1 }}
			>
				<CardHeader title={quiz.id + ") " + quiz.title} />
				<CardContent>{quiz.introduction}</CardContent>
			</CardActionArea>
		</Card>
	);
};
