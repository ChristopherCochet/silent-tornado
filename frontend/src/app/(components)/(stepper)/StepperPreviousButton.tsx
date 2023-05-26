"use client";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Button, { ButtonProps } from "@mui/material/Button";
import { ActiveStepProps } from "./types";

type StepperPreviousButtonProps = ButtonProps & ActiveStepProps;

const StepperPreviousButton = (props: StepperPreviousButtonProps) => {
	const { activeStep, setActiveStep, disabled, ...rest } = props;

	const handleClickPrevious = () => setActiveStep(activeStep - 1);

	return (
		<Button
			{...rest}
			size="small"
			onClick={handleClickPrevious}
			startIcon={<ChevronLeft />}
			disabled={activeStep === 0 || disabled}
		>
			Previous
		</Button>
	);
};

export default StepperPreviousButton;
