"use client";

import { useLocalStorage } from "@/hooks/localStorage";
import { Answer } from "@/interfaces/Answer";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import { Stack } from "@mui/material";
import { useState } from "react";
import QuestionCard from "./QuestionCard";
import SubmitQuizCard from "./SubmitQuizCard";

type Props = {
	quiz: Quiz;
};

const DoQuiz = (props: Props) => {
	const { quiz } = props;
	const { questions = [] } = quiz;

	const [activeStep, setActiveStep] = useState(0);

	const [submission, setSubmission] = useLocalStorage(
		`submission(quiz_slug=${quiz.slug})`,
		{
			answers: [
				...questions.map((question) => {
					return {
						questionId: question.id,
						questionOptionId: question.options[0].id,
					};
				}),
			] as Partial<Answer>[],
		} as Submission
	);

	return (
		<Stack spacing={2}>
			{activeStep < questions.length && (
				<QuestionCard
					question={questions[activeStep]}
					index={activeStep}
					handlePrevious={() => setActiveStep(activeStep - 1)}
					handleNext={() => setActiveStep(activeStep + 1)}
					submission={submission}
					setSubmission={setSubmission}
					totalSteps={questions.length}
				/>
			)}

			{activeStep === questions.length && (
				<SubmitQuizCard quiz={quiz} submission={submission} />
			)}
		</Stack>
	);
};

export default DoQuiz;
