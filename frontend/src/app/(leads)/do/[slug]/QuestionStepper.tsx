"use client";

import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import QuestionPreview from "@/app/(components)/(submission)/QuestionPreview";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import SubmitQuizForm from "./SubmitQuizForm";

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const QuestionStepper = (props: Props) => {
	const { quiz, submission } = props;
	const { questions = [] } = quiz;

	const [activeStep, setActiveStep] = useState(0);
	const router = useRouter();
	const searchParams = useSearchParams();
	const pathname = usePathname();

	const handleStepChange = (step: number) => {
		setActiveStep(step);
		let url = pathname;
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
				<Card>
					<CardHeader title={quiz.title} />
					<CardContent>
						<Stack spacing={2} alignItems="center">
							<Typography>{quiz.introduction}</Typography>
							<Box>
								<Button
									size="large"
									onClick={() => {
										handleStepChange(activeStep + 1);
									}}
									variant="contained"
								>
									Take Quiz!
								</Button>
							</Box>
						</Stack>
					</CardContent>
				</Card>
			)}

			{activeStep > 0 && activeStep < totalSteps && (
				<StepperCard
					title={`Question ${activeStep}`}
					activeStep={activeStep}
					setActiveStep={handleStepChange}
					totalSteps={totalSteps}
				>
					<QuestionPreview
						question={questions[activeStep - 1]}
						submission={submission}
					/>
				</StepperCard>
			)}

			{activeStep === totalSteps && (
				<StepperCard
					title={"Submit Quiz"}
					activeStep={activeStep}
					setActiveStep={handleStepChange}
					totalSteps={totalSteps}
					showProgressBar={false}
					rightAction={null}
				>
					<SubmitQuizForm submission={submission} />
				</StepperCard>
			)}
		</Stack>
	);
};

export default QuestionStepper;
