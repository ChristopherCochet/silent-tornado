"use client";

import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import { Question } from "@/interfaces/Question";

type Props = {
	question: Question;
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
};

const EditQuestionCard = (props: Props) => {
	const { question, activeStep, setActiveStep, totalSteps } = props;

	return (
		<StepperCard
			title="Question"
			activeStep={activeStep}
			setActiveStep={setActiveStep}
			totalSteps={totalSteps}
		>
			{question.id}
		</StepperCard>
	);
};

export default EditQuestionCard;
