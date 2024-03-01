import { StepperContext } from "@/contexts/StepperContext";
import { useNavigation } from "@/hooks/navigation";
import { FC, ReactNode, useCallback, useMemo, useState } from "react";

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

  const updateURL = useCallback(
    (step: number) => {
      const newPath =
        step === 0 ? router.pathName : `${router.pathName}?step=${step}`;
      router.replace(newPath);
    },
    [router]
  );

  const nextStep = useCallback(() => {
    setCurrentStep((prev) => {
      const newStep = Math.min(prev + 1, numberOfSteps - 1);
      updateURL(newStep);
      return newStep;
    });
  }, [numberOfSteps, updateURL]);

  const prevStep = useCallback(() => {
    setCurrentStep((prev) => {
      const newStep = Math.max(0, prev - 1);
      updateURL(newStep);
      return newStep;
    });
  }, [updateURL]);

  const setStep = useCallback(
    (step: number) => {
      setCurrentStep(step);
      updateURL(step);
    },
    [updateURL]
  );

  const contextValue = useMemo(
    () => ({
      currentStep,
      setStep,
      nextStep,
      prevStep,
      numberOfSteps,
    }),
    [currentStep, setStep, nextStep, prevStep, numberOfSteps]
  );

  return (
    <StepperContext.Provider value={contextValue}>
      {children}
    </StepperContext.Provider>
  );
};
