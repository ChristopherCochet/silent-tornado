"use client";
import QuestionPreview from "@/components/question/QuestionPreview";
import StepButton from "@/components/stepper/StepButton";
import StepperCard from "@/components/stepper/StepperCard";
import useStepper from "@/hooks/useStepper";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";

type Props = {
  quiz: Quiz;
  submission: Submission;
};

const QuizQuestionCard = ({ quiz, submission }: Props) => {
  const { prevStep, nextStep, currentStep, numberOfSteps } = useStepper();
  const { questions = [] } = quiz;

  return (
    <StepperCard
      title={`Question ${currentStep}`}
      activeStep={currentStep}
      totalSteps={numberOfSteps}
      leftAction={
        <StepButton
          direction="previous"
          activeStep={currentStep}
          handleClick={prevStep}
          totalSteps={numberOfSteps}
          disabled={currentStep === 1}
        />
      }
      rightAction={
        <StepButton
          direction="next"
          activeStep={currentStep}
          handleClick={nextStep}
          totalSteps={numberOfSteps}
          disabled={
            !(submission.answers || []).find(
              (answer) => answer.questionId === questions[currentStep - 1]?.id
            )
          }
        />
      }
      cardProps={{
        sx(theme) {
          return {
            [theme.breakpoints.up("sm")]: {
              width: "70%",
            },
            width: "100%",
          };
        },
      }}
    >
      <QuestionPreview
        question={questions[currentStep - 1]}
        submission={submission}
      />
    </StepperCard>
  );
};

export default QuizQuestionCard;
