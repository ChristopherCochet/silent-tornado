"use client";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Button, { ButtonProps } from "@mui/material/Button";
import { ActiveStepProps } from "./types";

type StepperPreviousButtonProps = ButtonProps & ActiveStepProps;

const StepperPreviousButton = (props: StepperPreviousButtonProps) => {
	const { activeStep, setActiveStep, totalSteps, ...rest } = props;

	const handleClickPrevious = () => setActiveStep(activeStep - 1);

	return (
		<Button
			size="small"
			onClick={handleClickPrevious}
			startIcon={<ChevronLeft />}
			disabled={activeStep === 0}
			{...rest}
		>
			Previous
		</Button>
	);
};

export default StepperPreviousButton;
