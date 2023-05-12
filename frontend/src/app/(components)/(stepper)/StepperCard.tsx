"use client";

import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import LinearProgress from "@mui/material/LinearProgress";
import { ReactNode } from "react";

type activeStepProps = {
	activeStep: number;
	setActiveStep: (step: number) => void;
	totalSteps: number;
};

type StepperCardProps = activeStepProps & {
	title: string;
	children: ReactNode;
	leftAction?: ReactNode;
	rightAction?: ReactNode;
	showProgressBar?: boolean;
};

const DefaultLeftAction = (props: activeStepProps) => {
	const { activeStep, setActiveStep } = props;

	const handleClickPrevious = () => setActiveStep(activeStep - 1);

	return (
		<Button
			size="small"
			onClick={handleClickPrevious}
			startIcon={<ChevronLeft />}
			disabled={activeStep === 0}
		>
			Previous
		</Button>
	);
};

const DefaultRightAction = (props: activeStepProps) => {
	const { activeStep, setActiveStep, totalSteps } = props;

	const handleClickNext = () => setActiveStep(activeStep + 1);

	return (
		<Button
			size="small"
			onClick={handleClickNext}
			endIcon={<ChevronRight />}
			disabled={activeStep === totalSteps}
		>
			Next
		</Button>
	);
};

const StepperCard = (props: StepperCardProps) => {
	const {
		activeStep,
		setActiveStep,
		totalSteps,
		title,
		children,
		leftAction = (
			<DefaultLeftAction
				activeStep={activeStep}
				setActiveStep={setActiveStep}
				totalSteps={totalSteps}
			/>
		),
		rightAction = (
			<DefaultRightAction
				activeStep={activeStep}
				setActiveStep={setActiveStep}
				totalSteps={totalSteps}
			/>
		),
		showProgressBar = true,
	} = props;
	return (
		<Card>
			<CardHeader title={title} />
			<CardContent>{children}</CardContent>
			<CardActions>
				<Box
					width="100%"
					justifyContent="space-between"
					alignItems="center"
					display="flex"
				>
					<Box>{leftAction}</Box>
					{showProgressBar && (
						<Box sx={{ width: "60%" }}>
							<LinearProgress
								variant="determinate"
								value={(activeStep / (totalSteps - 1)) * 100}
							/>
						</Box>
					)}
					<Box>{rightAction}</Box>
				</Box>
			</CardActions>
		</Card>
	);
};

export default StepperCard;
