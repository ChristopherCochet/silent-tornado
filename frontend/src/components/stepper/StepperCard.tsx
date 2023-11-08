"use client";

import Box from "@mui/material/Box";
import Card, { CardProps } from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";
import { ActiveStepProps } from "./types";

type StepperCardProps = ActiveStepProps & {
  title: string;
  children: ReactNode;
  leftAction?: ReactNode;
  rightAction?: ReactNode;
  hideProgressBar?: boolean;
  cardProps?: CardProps;
  progressValue?: number;
};

const StepperCard = (props: StepperCardProps) => {
  const {
    activeStep,
    setActiveStep,
    totalSteps,
    title,
    children,
    leftAction = null,
    rightAction = null,
    hideProgressBar = false,
    progressValue = (activeStep / (totalSteps - 1)) * 100,
    cardProps,
  } = props;

  return (
    <Card {...cardProps}>
      <CardHeader title={<Typography variant="h6">{title}</Typography>} />
      <CardContent>{children}</CardContent>
      <CardActions>
        <Box
          width="100%"
          justifyContent="space-between"
          alignItems="center"
          display="flex"
          flexDirection="row-reverse"
        >
          {rightAction}
          {!hideProgressBar && (
            <Box sx={{ width: "100%" }}>
              <LinearProgress
                variant="determinate"
                value={progressValue}
                sx={{
                  height: 12,
                  borderRadius: 2,
                  ml: 2,
                  mr: 5,
                }}
              />
            </Box>
          )}
          {leftAction}
        </Box>
      </CardActions>
    </Card>
  );
};

export default StepperCard;
