"use client";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import Button from "@mui/material/Button";
import MobileStepper from "@mui/material/MobileStepper";
import { Dispatch, SetStateAction } from "react";

interface Props {
	activeStep: number;
	setActiveStep: Dispatch<SetStateAction<number>>;
	totalSteps: number;
}

export default function StepperProgress(props: Props) {
	const { activeStep, setActiveStep, totalSteps } = props;

	const handleNext = () => {
		setActiveStep((prevActiveStep) => prevActiveStep + 1);
	};

	const handleBack = () => {
		setActiveStep((prevActiveStep) => prevActiveStep - 1);
	};

	return (
		<MobileStepper
			variant="progress"
			steps={totalSteps}
			position="static"
			activeStep={activeStep}
			sx={{ flexGrow: 1 }}
			nextButton={
				<Button
					size="small"
					onClick={handleNext}
					disabled={activeStep === totalSteps - 1}
				>
					Next
					<KeyboardArrowRight />
				</Button>
			}
			backButton={
				<Button
					size="small"
					onClick={handleBack}
					disabled={activeStep === 0}
				>
					<KeyboardArrowLeft />
					Back
				</Button>
			}
		/>
	);
}
