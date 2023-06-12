"use client";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Button, CardActions } from "@mui/material";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

type Props = {
	quiz: Quiz;
};

const QuizCard = (props: Props) => {
	const { quiz } = props;
	const router = useNavigation();
	return (
		<Card>
			<CardActionArea
				onClick={() => router.push(`/dashboard/quiz/${quiz.id}`)}
			>
				<CardMedia
					component="img"
					height="140"
					image={quiz.backgroundImageUrl}
					alt={"image" + quiz.title}
				/>
				<CardContent>
					<Typography gutterBottom variant="h5" component="div">
						{quiz.title}
					</Typography>
					<Typography variant="body2" color="text.secondary">
						{quiz.introduction}
					</Typography>
				</CardContent>
			</CardActionArea>
			<CardActions
				sx={{
					display: "flex",
					width: "100%",
				}}
			>
				<Button
					startIcon={<EditIcon />}
					onClick={() => router.push(`/dashboard/quiz/${quiz.id}`)}
				>
					Edit
				</Button>
				<Button startIcon={<DeleteIcon />} color="error">
					Delete
				</Button>
			</CardActions>
		</Card>
	);
};

export default QuizCard;
