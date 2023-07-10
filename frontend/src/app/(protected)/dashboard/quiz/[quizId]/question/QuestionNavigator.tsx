"use client";

import StepperNextButton from "@/app/(components)/(stepper)/StepperNextButton";
import StepperPreviousButton from "@/app/(components)/(stepper)/StepperPreviousButton";
import { Quiz } from "@/interfaces/Quiz";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

type QuestionNavigatorProps = {
  quiz: Quiz;
  activeStep: number;
  setActiveStep: (step: number) => void;
  totalSteps: number;
};

const QuestionNavigator = (props: QuestionNavigatorProps) => {
  const { quiz, activeStep, setActiveStep, totalSteps } = props;

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      width="100%"
    >
      <StepperPreviousButton
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        totalSteps={totalSteps}
      />

      <Typography variant="h6">
        {!activeStep ? "Introduction" : `Question ${activeStep}`}
      </Typography>

      <StepperNextButton
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        totalSteps={totalSteps}
        disabled={activeStep === totalSteps - 1}
        sx={{
          ml: 3,
        }}
      />
    </Stack>
  );
};

export default QuestionNavigator;
