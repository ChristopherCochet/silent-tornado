"use client";

import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import { User } from "@/interfaces/User";
import Image from "next/image";
import { useLayoutEffect, useState } from "react";
import EditIntroductionCard from "./EditIntroductionCard";
import EditQuestionCard from "./EditQuestionCard";

type Props = {
	quiz: Quiz;
	me: User;
};

const EditQuestionStepper = (props: Props) => {
	const { quiz, me } = props;
	const { questions = [] } = quiz;

	const totalSteps = questions.length + 1;

	const [activeStep, setActiveStep] = useState(0);
	const [activeQuestion, setActiveQuestion] = useState(
		questions[activeStep - 1]
	);
	const router = useNavigation();
	const searchParams = router.searchParams;

	const handleStepChange = (step: number) => {
		setActiveStep(step);
		setActiveQuestion(questions[step - 1]);
		let url = router.pathName;
		if (step !== 0) url += "?step=" + step;
		router.replace(url);
	};

	useLayoutEffect(() => {
		const step = parseInt(searchParams.get("step") || "0");
		setActiveStep(step);
		setActiveQuestion(questions[step - 1]);
	}, [searchParams]);

	useLayoutEffect(() => {
		setActiveQuestion(questions[activeStep - 1]);
	}, [activeStep, questions]);

	return (
		<>
			{quiz?.backgroundImageUrl && (
				<Image
					src={quiz?.backgroundImageUrl!}
					fill
					style={{
						objectFit: "cover",
						zIndex: -1,
					}}
					alt="Background image"
					quality={70}
				/>
			)}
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
					quiz={quiz}
					question={activeQuestion}
					activeStep={activeStep}
					setActiveStep={handleStepChange}
					totalSteps={totalSteps}
				/>
			)}
		</>
	);
};

export default EditQuestionStepper;
