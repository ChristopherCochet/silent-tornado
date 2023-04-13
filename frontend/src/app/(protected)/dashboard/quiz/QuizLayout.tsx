"use client";

import { CreateQuizFormDialog } from "@/components/CreateQuizForm";
import { QuizCard } from "@/components/QuizCard";
import { Quiz } from "@/interfaces/Quiz";
import { Button, Stack } from "@mui/material";
import { useState } from "react";

type Props = {
	quizzes: Quiz[];
};

const QuizLayout = (props: Props) => {
	const { quizzes } = props;
	const [formDialogOpen, setFormDialogOpen] = useState(false);

	return (
		<Stack spacing={2}>
			<Stack spacing={2}>
				{quizzes.map((quiz: Quiz) => (
					<QuizCard key={quiz.id} quiz={quiz} />
				))}
			</Stack>
			<div>
				<Button
					variant="outlined"
					onClick={() => setFormDialogOpen(true)}
				>
					Create new quiz
				</Button>
				<CreateQuizFormDialog
					open={formDialogOpen}
					onClose={() => setFormDialogOpen(false)}
				/>
			</div>
		</Stack>
	);
};

export default QuizLayout;
