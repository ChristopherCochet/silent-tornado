"use client";
import QuestionPreview from "@/components/question/QuestionPreview";
import StepperButton from "@/components/stepper/StepperButton";
import StepperCard from "@/components/stepper/StepperCard";
import useStepper from "@/hooks/useStepper";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";

type Props = {
  quiz: Quiz;
  submission: Submission;
};

const QuizQuestionCard = ({ quiz, submission }: Props) => {
  const { setStep, prevStep, nextStep, currentStep, numberOfSteps } =
    useStepper();
  const { questions = [] } = quiz;

  return (
    <StepperCard
      title={`Question ${currentStep}`}
      activeStep={currentStep}
      setActiveStep={setStep}
      totalSteps={numberOfSteps}
      leftAction={
        <StepperButton
          direction="previous"
          activeStep={currentStep}
          setActiveStep={prevStep}
          totalSteps={numberOfSteps}
          disabled={currentStep === 1}
        />
      }
      rightAction={
        <StepperButton
          direction="next"
          activeStep={currentStep}
          setActiveStep={nextStep}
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
