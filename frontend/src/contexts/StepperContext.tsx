import { createContext } from "react";

interface StepperContextType {
  currentStep: number;
  numberOfSteps: number;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
}

const StepperContext = createContext<StepperContextType | undefined>(undefined);

export { StepperContext };
