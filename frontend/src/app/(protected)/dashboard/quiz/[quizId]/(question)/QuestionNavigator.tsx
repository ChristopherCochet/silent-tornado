"use client";

import StepperNextButton from "@/app/(components)/(stepper)/StepperNextButton";
import StepperPreviousButton from "@/app/(components)/(stepper)/StepperPreviousButton";
import { Quiz } from "@/interfaces/Quiz";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import AddQuestionButton from "./AddQuestionButton";

type QuestionNavigatorProps = {
	quiz: Quiz;
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
};

const QuestionNavigator = (props: QuestionNavigatorProps) => {
	const { quiz, activeStep, setActiveStep, totalSteps } = props;

	const handleChange = (event: SelectChangeEvent) => {
		setActiveStep(Number(event.target.value));
	};

	return (
		<Stack
			direction="row"
			justifyContent="space-between"
			alignItems="center"
			width="100%"
		>
			<StepperPreviousButton
				activeStep={activeStep}
				setActiveStep={setActiveStep}
				totalSteps={totalSteps}
			/>
			<Box
				width={"100%"}
				sx={{
					display: "flex",
					justifyContent: "center",
				}}
			>
				<FormControl sx={{ minWidth: 180 }}>
					<InputLabel id="question-navigator-label">Go to</InputLabel>
					<Select
						labelId="question-navigator-label"
						id="question-navigator"
						value={activeStep.toString()}
						label="Go to"
						onChange={handleChange}
					>
						<MenuItem value={0}>Introduction</MenuItem>
						{Array.from(Array(totalSteps - 1).keys()).map(
							(step) => (
								<MenuItem
									key={`question_${step + 1}`}
									value={step + 1}
								>
									Question {step + 1}
								</MenuItem>
							)
						)}
					</Select>
				</FormControl>
			</Box>
			{activeStep === totalSteps - 1 ? (
				<AddQuestionButton
					quizId={quiz.id}
					sx={{
						minWidth: 170,
					}}
				/>
			) : (
				<StepperNextButton
					activeStep={activeStep}
					setActiveStep={setActiveStep}
					totalSteps={totalSteps}
				/>
			)}
		</Stack>
	);
};

export default QuestionNavigator;
