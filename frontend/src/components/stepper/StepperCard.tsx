"use client";

import useStepper from "@/hooks/useStepper";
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
    title,
    children,
    leftAction = null,
    rightAction = null,
    hideProgressBar = false,
    cardProps,
  } = props;

  const { currentStep, numberOfSteps } = useStepper();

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
                value={(currentStep / (numberOfSteps - 1)) * 100}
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
