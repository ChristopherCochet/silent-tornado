"use client";
import QuestionPreview from "@/app/(components)/(submission)/QuestionPreview";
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
	index: number;
	handleClickPrevious: () => void;
	handleClickNext: () => void;
	totalSteps: number;
};

const QuestionStepperCard = (props: Props) => {
	const {
		question,
		index,
		handleClickPrevious,
		handleClickNext,
		submission,
		totalSteps,
	} = props;

	return (
		<Card>
			<CardHeader title={`Question ${index + 1}`} />
			<CardContent>
				<QuestionPreview
					question={question}
					submission={submission}
					readOnly={!!submission.submittedDate}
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

export default QuestionStepperCard;
