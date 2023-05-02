"use client";

import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import { Stack } from "@mui/material";
import { useState } from "react";
import QuestionStepperCard from "./QuestionStepperCard";
import SubmitQuizCard from "./SubmitQuizCard";

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const QuestionStepper = (props: Props) => {
	const { quiz, submission } = props;
	const { questions = [] } = quiz;

	const submitted = !!submission?.submittedDate;

	const [activeStep, setActiveStep] = useState(0);

	const handleClickPrevious = () => setActiveStep(activeStep - 1);
	const handleClickNext = () => setActiveStep(activeStep + 1);

	return (
		<Stack spacing={2}>
			{activeStep < questions.length && (
				<QuestionStepperCard
					question={questions[activeStep]}
					submission={submission}
					index={activeStep}
					handleClickPrevious={handleClickPrevious}
					handleClickNext={handleClickNext}
					totalSteps={questions.length}
				/>
			)}

			{activeStep === questions.length && !submitted && (
				<SubmitQuizCard
					quiz={quiz}
					submission={submission}
					handleClickPrevious={handleClickPrevious}
				/>
			)}
		</Stack>
	);
};

export default QuestionStepper;
