export type ActiveStepProps = {
  activeStep: number;
  setActiveStep: (step: number) => void;
  totalSteps: number;
  direction?: "previous" | "next";
};
