"use client";

import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import MobileStepper from "@mui/material/MobileStepper";
import { ReactNode } from "react";
import StepperNextButton from "./StepperNextButton";
import StepperPreviousButton from "./StepperPreviousButton";
import { ActiveStepProps } from "./types";

type StepperCardProps = ActiveStepProps & {
	title: string;
	children: ReactNode;
	leftAction?: ReactNode;
	rightAction?: ReactNode;
	hideProgressBar?: boolean;
};

const StepperCard = (props: StepperCardProps) => {
	const {
		activeStep,
		setActiveStep,
		totalSteps,
		title,
		children,
		leftAction = (
			<StepperPreviousButton
				activeStep={activeStep}
				setActiveStep={setActiveStep}
				totalSteps={totalSteps}
			/>
		),
		rightAction = (
			<StepperNextButton
				activeStep={activeStep}
				setActiveStep={setActiveStep}
				totalSteps={totalSteps}
			/>
		),
	} = props;
	return (
		<Card>
			<CardHeader title={title} />
			<CardContent>{children}</CardContent>
			<CardActions>
				<MobileStepper
					variant="progress"
					steps={totalSteps}
					position="static"
					activeStep={activeStep}
					nextButton={rightAction}
					backButton={leftAction}
					sx={{ width: "100%", backgroundColor: "transparent" }}
				/>
			</CardActions>
		</Card>
	);
};

export default StepperCard;
