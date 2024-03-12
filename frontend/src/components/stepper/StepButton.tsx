"use client";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";

import Button, { ButtonProps } from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import t from "./translations";
import { ActiveStepProps } from "./types";

type StepButtonProps = ButtonProps &
  ActiveStepProps & {
    direction: "next" | "previous";
    handleClick: () => void;
  };

const StepButton = (props: StepButtonProps) => {
  const { activeStep, handleClick, totalSteps, direction, ...rest } = props;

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
        {isNext ? t.common.next : t.common.previous}
      </Typography>
    </Button>
  );
};

export default StepButton;
