"use client";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";

import AddQuestionButton from "./AddQuestionButton";
import QuizIntroductionCard from "./QuizIntroductionCard";

type Props = {
  quiz: Quiz;
};

const QuizPage = (props: Props) => {
  const { quiz } = props;

  const router = useNavigation();
  const totalSteps = (quiz?.questions || []).length + 1;

  const handleSetActiveStep = () => {
    if (!quiz.questions || quiz.questions.length === 0) {
      return;
    }

    router.push(`/dashboard/quiz/${quiz.id}/question/${quiz.questions[0].id}`);
  };

  return (
    <Stack spacing={1}>
      <QuizIntroductionCard
        quiz={quiz}
        activeStep={0}
        setActiveStep={handleSetActiveStep}
        totalSteps={totalSteps}
      />
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <AddQuestionButton quiz={quiz} />
      </Box>
    </Stack>
  );
};

export default QuizPage;
