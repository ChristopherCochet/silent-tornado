"use client";
import ChevronRight from "@mui/icons-material/ChevronRight";
import Button, { ButtonProps } from "@mui/material/Button";
import { ActiveStepProps } from "./types";

type StepperNextButtonProps = ButtonProps & ActiveStepProps;

const StepperNextButton = (props: StepperNextButtonProps) => {
	const { activeStep, setActiveStep, totalSteps, ...rest } = props;

	const handleClickNext = () => setActiveStep(activeStep + 1);

	return (
		<Button
			size="small"
			onClick={handleClickNext}
			endIcon={<ChevronRight />}
			disabled={activeStep === totalSteps}
			{...rest}
		>
			Next
		</Button>
	);
};

export default StepperNextButton;
