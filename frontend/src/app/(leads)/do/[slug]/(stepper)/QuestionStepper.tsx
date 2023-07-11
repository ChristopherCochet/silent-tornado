"use client";

import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import { useEffect, useState } from "react";
import QuizIntroductionCard from "./QuizIntroductionCard";
import QuizQuestionCard from "./QuizQuestionCard";
import QuizSubmitCard from "./QuizSubmitCard";

type Props = {
  quiz: Quiz;
  submission: Submission;
};

const QuestionStepper = (props: Props) => {
  const { quiz, submission } = props;
  const { questions = [] } = quiz;

  const router = useNavigation();
  const searchParams = router.searchParams;

  const [activeStep, setActiveStep] = useState(0);
  const totalSteps = questions.length + 1;

  const handleStepChange = (step: number) => {
    setActiveStep(step);
    let url = router.pathName;
    if (step !== 0) url += "?step=" + step;
    router.replace(url);
  };

  useEffect(() => {
    const step = parseInt(searchParams.get("step") || "0");
    setActiveStep(step);
  }, [searchParams]);

  return (
    <>
      {activeStep === 0 && (
        <QuizIntroductionCard
          quiz={quiz}
          activeStep={activeStep}
          handleStepChange={handleStepChange}
        />
      )}

      {activeStep > 0 && activeStep < totalSteps && (
        <QuizQuestionCard
          quiz={quiz}
          submission={submission}
          activeStep={activeStep}
          totalSteps={totalSteps}
          handleStepChange={handleStepChange}
        />
      )}

      {activeStep === totalSteps && (
        <QuizSubmitCard
          submission={submission}
          activeStep={activeStep}
          setActiveStep={handleStepChange}
          totalSteps={totalSteps}
          handleStepChange={handleStepChange}
        />
      )}
    </>
  );
};

export default QuestionStepper;
