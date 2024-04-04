"use client";

import StepButton from "@/components/stepper/StepButton";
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
      <StepButton
        direction="previous"
        activeStep={activeStep}
        handleClick={() => setActiveStep(activeStep - 1)}
        totalSteps={totalSteps}
        color="secondary"
      />

      <Typography variant="h6">
        {!activeStep
          ? t.introduction.title
          : `${t.question.title} ${activeStep}`}
      </Typography>

      <StepButton
        direction="next"
        activeStep={activeStep}
        handleClick={() => setActiveStep(activeStep + 1)}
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
