"use client";

import StepperNextButton from "@/app/(components)/(stepper)/StepperNextButton";
import StepperPreviousButton from "@/app/(components)/(stepper)/StepperPreviousButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import t from "./translations";

type QuestionNavigatorProps = {
  activeStep: number;
  setActiveStep: (step: number) => void;
  totalSteps: number;
};

const QuestionNavigator = (props: QuestionNavigatorProps) => {
  const { activeStep, setActiveStep, totalSteps } = props;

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
        color="secondary"
      />

      <Typography variant="h6">
        {!activeStep
          ? t.introduction.title
          : `${t.question.title} ${activeStep}`}
      </Typography>

      <StepperNextButton
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        totalSteps={totalSteps}
        disabled={activeStep === totalSteps - 1}
        sx={{
          ml: 3,
        }}
        color="secondary"
      />
    </Stack>
  );
};

export default QuestionNavigator;
