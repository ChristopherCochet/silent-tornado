"use client";

import { useNavigation } from "@/hooks";
import { Quiz } from "@/interfaces/Quiz";
import { User } from "@/interfaces/User";
import Stack from "@mui/material/Stack";
import { useEffect, useState } from "react";
import AddQuestionButton from "./AddQuestionButton";
import EditIntroductionCard from "./EditIntroductionCard";
import EditQuestionCard from "./EditQuestionCard";

type Props = {
	quiz: Quiz;
	me: User;
};

const EditQuestionStepper = (props: Props) => {
	const { quiz, me } = props;
	const { questions = [] } = quiz;

	const [activeStep, setActiveStep] = useState(0);
	const router = useNavigation();
	const searchParams = router.searchParams;

	const handleStepChange = (step: number) => {
		setActiveStep(step);
		let url = router.pathName;
		if (step !== 0) url += "?step=" + step;
		router.replace(url);
	};

	useEffect(() => {
		const step = parseInt(searchParams.get("step") || "0");
		setActiveStep(step);
	}, [searchParams]);

	const totalSteps = questions.length + 1;

	return (
		<Stack spacing={2}>
			{activeStep === 0 && (
				<EditIntroductionCard
					quiz={quiz}
					activeStep={activeStep}
					setActiveStep={handleStepChange}
					totalSteps={totalSteps}
					companyLogo={me?.company?.logoUrl}
				/>
			)}
			{activeStep > 0 && (
				<EditQuestionCard
					question={questions[activeStep - 1]}
					activeStep={activeStep}
					setActiveStep={handleStepChange}
					totalSteps={totalSteps}
				/>
			)}
			<AddQuestionButton quizId={quiz.id} />
		</Stack>
	);
};

export default EditQuestionStepper;
