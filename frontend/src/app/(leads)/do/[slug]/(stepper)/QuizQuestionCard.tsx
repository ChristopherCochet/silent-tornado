"use client";
import QuestionPreview from "@/app/(components)/(question)/QuestionPreview";
import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import StepperNextButton from "@/app/(components)/(stepper)/StepperNextButton";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";

type Props = {
  quiz: Quiz;
  submission: Submission;
  activeStep: number;
  totalSteps: number;
  handleStepChange: (step: number) => void;
};

const QuizQuestionCard = (props: Props) => {
  const { quiz, submission, activeStep, totalSteps, handleStepChange } = props;
  const { questions = [] } = quiz;

  return (
    <StepperCard
      title={`Question ${activeStep}`}
      activeStep={activeStep}
      setActiveStep={handleStepChange}
      totalSteps={totalSteps}
      rightAction={
        <StepperNextButton
          activeStep={activeStep}
          setActiveStep={handleStepChange}
          totalSteps={totalSteps}
          disabled={
            !(submission.answers || []).find(
              (answer) => answer.questionId === questions[activeStep - 1].id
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
        question={questions[activeStep - 1]}
        submission={submission}
      />
    </StepperCard>
  );
};

export default QuizQuestionCard;
