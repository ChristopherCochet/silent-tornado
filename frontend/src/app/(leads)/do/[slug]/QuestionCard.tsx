"use client";
import PreviewQuestion from "@/app/(protected)/dashboard/quiz/[quizId]/(question)/PreviewQuestion";
import { Answer } from "@/interfaces/Answer";
import { Question } from "@/interfaces/Question";
import { Submission } from "@/interfaces/Submission";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import {
	Box,
	Button,
	Card,
	CardActions,
	CardContent,
	CardHeader,
	LinearProgress,
} from "@mui/material";

type Props = {
	question: Question;
	submission: Submission;
	setSubmission: (submission: Submission) => void;
	index: number;
	handleClickPrevious: () => void;
	handleClickNext: () => void;
	totalSteps: number;
};

const QuestionCard = (props: Props) => {
	const {
		question,
		index,
		handleClickPrevious,
		handleClickNext,
		submission,
		setSubmission,
		totalSteps,
	} = props;

	return (
		<Card>
			<CardHeader title={`Question ${index + 1}`} />
			<CardContent>
				<PreviewQuestion
					question={question}
					selectedAnswer={
						submission?.answers?.find(
							(answer) => answer.questionId === question.id
						)?.questionOptionId!
					}
					onChangeAnswer={(questionOptionId: number) => {
						const newAnswers = submission?.answers.map(
							(answer: Answer) => {
								if (answer.questionId === question.id) {
									return {
										...answer,
										questionId: question.id,
										questionOptionId,
									};
								}
								return answer;
							}
						);
						setSubmission({
							...submission,
							answers: newAnswers,
						});
					}}
				/>
			</CardContent>
			<CardActions>
				<Box
					width="100%"
					justifyContent="space-between"
					alignItems="center"
					display="flex"
				>
					<Button
						size="small"
						onClick={handleClickPrevious}
						startIcon={<ChevronLeft />}
						disabled={index === 0}
					>
						Previous
					</Button>
					<Box sx={{ width: "60%" }}>
						<LinearProgress
							variant="determinate"
							value={(index / totalSteps) * 100}
						/>
					</Box>
					<Button
						size="small"
						onClick={handleClickNext}
						endIcon={<ChevronRight />}
					>
						Next
					</Button>
				</Box>
			</CardActions>
		</Card>
	);
};

export default QuestionCard;
