"use client";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import { ellipsis } from "@/utils/ellipsis";
import EditIcon from "@mui/icons-material/Edit";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import DeleteQuizButton from "./DeleteQuizButton";

type Props = {
	quiz: Quiz;
};

const QuizCard = (props: Props) => {
	const { quiz } = props;
	const router = useNavigation();
	return (
		<Card
			sx={{
				width: { xs: "100%", lg: "33%" },
			}}
		>
			<CardActionArea
				onClick={() => router.push(`/dashboard/quiz/${quiz.id}`)}
			>
				<CardMedia
					component="img"
					height="140"
					image={
						quiz?.backgroundImageUrl ||
						"/images/backgrounds/quiz.webp"
					}
					alt={"image" + quiz.title}
				/>
				<CardContent
					sx={{
						height: 140,
					}}
				>
					<Typography gutterBottom variant="h5" component="div">
						{quiz.title}
					</Typography>
					<Typography variant="body2" color="text.secondary">
						{ellipsis(quiz.introduction || "", 180)}
					</Typography>
				</CardContent>
			</CardActionArea>
			<CardActions
				sx={{
					display: "flex",
					justifyContent: "flex-end",
					width: "100%",
				}}
			>
				<Button
					startIcon={<EditIcon />}
					onClick={() => router.push(`/dashboard/quiz/${quiz.id}`)}
				>
					Edit
				</Button>
				<DeleteQuizButton quizId={quiz.id} />
			</CardActions>
		</Card>
	);
};

export default QuizCard;
