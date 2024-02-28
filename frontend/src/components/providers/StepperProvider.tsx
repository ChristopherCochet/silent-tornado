import { StepperContext } from "@/contexts/StepperContext";
import { useNavigation } from "@/hooks/navigation";
import { FC, ReactNode, useMemo, useState } from "react";

interface StepperProviderProps {
  numberOfSteps: number;
  startStep?: number;
  children: ReactNode;
}

export const StepperProvider: FC<StepperProviderProps> = ({
  numberOfSteps,
  startStep = 0,
  children,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(startStep);

  const router = useNavigation();

  const updateURL = (step: number) => {
    let url = router.pathName;
    if (step !== 0) url += "?step=" + step;
    return url;
  };

  const nextStep = () =>
    setCurrentStep((prev) => {
      const newStep = prev + 1;

      const newUrl = updateURL(newStep);
      router.replace(newUrl);

      return newStep;
    });

  const prevStep = () =>
    setCurrentStep((prev) => {
      const newStep = Math.max(0, prev - 1);

      const newUrl = updateURL(newStep);
      router.replace(newUrl);

      return newStep;
    });

  const setStep = (step: number) => {
    const newUrl = updateURL(step);
    router.replace(newUrl);

    setCurrentStep(step);
  };

  const contextValue = useMemo(
    () => ({
      currentStep,
      setStep,
      nextStep,
      prevStep,
      numberOfSteps,
    }),
    [currentStep]
  );

  return (
    <StepperContext.Provider value={contextValue}>
      {children}
    </StepperContext.Provider>
  );
};
