"use client";
import ChevronRight from "@mui/icons-material/ChevronRight";
import Button, { ButtonProps } from "@mui/material/Button";
import { ActiveStepProps } from "./types";

type StepperNextButtonProps = ButtonProps & ActiveStepProps;

const StepperNextButton = (props: StepperNextButtonProps) => {
	const { activeStep, setActiveStep, totalSteps, disabled, ...rest } = props;

	const handleClickNext = () => setActiveStep(activeStep + 1);

	return (
		<Button
			{...rest}
			size="small"
			onClick={handleClickNext}
			endIcon={<ChevronRight />}
			disabled={activeStep === totalSteps || disabled}
		>
			Next
		</Button>
	);
};

export default StepperNextButton;
