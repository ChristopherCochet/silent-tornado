"use client";

import Box from "@mui/material/Box";
import Card, { CardProps } from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import LinearProgress from "@mui/material/LinearProgress";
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
	cardProps?: CardProps;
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
		hideProgressBar = false,
		cardProps,
	} = props;
	return (
		<Card {...cardProps}>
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
					{!hideProgressBar && (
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
