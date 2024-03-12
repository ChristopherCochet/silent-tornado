import { StepperContext } from "@/contexts/StepperContext";
import { useContext } from "react";

export default () => {
  const context = useContext(StepperContext);
  if (context === undefined) {
    throw new Error("useStepper must be used within a StepperProvider");
  }
  return context;
};
