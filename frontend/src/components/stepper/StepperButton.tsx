"use client";
import ChevronRight from "@mui/icons-material/ChevronRight";

import { ChevronLeft } from "@mui/icons-material";
import Button, { ButtonProps } from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import t from "./translations";
import { ActiveStepProps } from "./types";

type StepperButton = ButtonProps & ActiveStepProps;

const StepperButton = (props: StepperButton) => {
  const {
    direction = "previous",
    activeStep,
    setActiveStep,
    totalSteps,
    ...rest
  } = props;

  const handleClick = () =>
    direction === "previous"
      ? setActiveStep(activeStep - 1)
      : setActiveStep(activeStep + 1);

  const icon =
    direction == "previous"
      ? { startIcon: <ChevronLeft /> }
      : { endIcon: <ChevronRight /> };

  return (
    <Button
      size="small"
      onClick={handleClick}
      disabled={activeStep === totalSteps}
      {...icon}
      {...rest}
    >
      <Typography
        variant="overline"
        fontSize={(theme) => theme.typography.body2.fontSize}
      >
        {direction === "previous" ? t.common.previous : t.common.next}
      </Typography>
    </Button>
  );
};

export default StepperButton;
