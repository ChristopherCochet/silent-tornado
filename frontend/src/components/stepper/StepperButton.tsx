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

  const isNext = direction === "next";

  const disabled = isNext ? activeStep === totalSteps : activeStep === 0;

  return (
    <Button
      size="small"
      onClick={handleClick}
      endIcon={isNext ? <ChevronRight /> : null}
      startIcon={!isNext ? <ChevronLeft /> : null}
      disabled={disabled}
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
