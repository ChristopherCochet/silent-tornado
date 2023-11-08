"use client";

import LoadingSpinner from "@/components/LoadingSpinner";
import { Quiz } from "@/interfaces/Quiz";
import Box from "@mui/material/Box";
import QuestionStepper from "./(stepper)/QuestionStepper";
import QuizCompletedCard from "./(stepper)/QuizCompletedCard";
import useSubmission from "./useSubmission";

interface LeadsPageProps {
  quiz: Quiz;
}

const LeadsPage = (props: LeadsPageProps) => {
  const { quiz } = props;

  const submission = useSubmission(quiz);

  if (!submission) {
    return (
      <Box
        sx={(theme) => ({
          [theme.breakpoints.up("sm")]: {
            width: "70%",
          },
          width: "100%",
        })}
      >
        <LoadingSpinner />
      </Box>
    );
  }

  if (submission?.submittedDate) {
    return <QuizCompletedCard quiz={quiz} submission={submission} />;
  }

  return <QuestionStepper quiz={quiz} submission={submission} />;
};

export default LeadsPage;
