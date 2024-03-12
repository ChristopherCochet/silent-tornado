"use client";

import { StepperProvider } from "@/components/providers/StepperProvider";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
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

  const totalSteps = questions.length + 1;

  const { searchParams } = useNavigation();

  const activeStep = parseInt(searchParams.get("step") || "0");

  return (
    <StepperProvider startStep={activeStep} numberOfSteps={totalSteps}>
      {activeStep === 0 && <QuizIntroductionCard quiz={quiz} />}

      {activeStep > 0 && activeStep < totalSteps && (
        <QuizQuestionCard quiz={quiz} submission={submission} />
      )}

      {activeStep === totalSteps && <QuizSubmitCard submission={submission} />}
    </StepperProvider>
  );
};

export default QuestionStepper;
