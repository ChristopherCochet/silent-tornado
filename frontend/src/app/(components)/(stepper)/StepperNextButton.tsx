"use client";
import ChevronRight from "@mui/icons-material/ChevronRight";

import Button, { ButtonProps } from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import t from "./translations";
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
      <Typography
        variant="overline"
        fontSize={(theme) => theme.typography.body2.fontSize}
      >
        {t.common.next}
      </Typography>
    </Button>
  );
};

export default StepperNextButton;
