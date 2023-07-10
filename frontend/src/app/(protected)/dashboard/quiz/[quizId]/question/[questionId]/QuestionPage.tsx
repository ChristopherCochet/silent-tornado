"use client";

import { PageHeading } from "@/app/(components)/PageHeading";
import { useNavigation } from "@/hooks/navigation";
import { Question } from "@/interfaces/Question";
import { Quiz } from "@/interfaces/Quiz";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import AddQuestionButton from "../AddQuestionButton";
import EditQuestionCard from "../EditQuestionCard";

type Props = {
  quiz: Quiz;
  question: Question;
};

const QuestionPage = (props: Props) => {
  const { quiz, question } = props;

  const router = useNavigation();
  const index = (quiz.questions || []).findIndex((q) => q.id === question.id);
  const totalSteps = (quiz?.questions || []).length + 1;

  const handleSetActiveStep = (newStep: number) => {
    if (!quiz.questions || quiz.questions.length === 0) {
      return;
    }

    if (newStep === 0) {
      router.push(`/dashboard/quiz/${quiz.id}/introduction`);
      return;
    }

    const question = quiz.questions[newStep - 1];
    router.push(`/dashboard/quiz/${quiz.id}/question/${question.id}`);
  };

  return (
    <Stack spacing={1} alignItems="center">
      <PageHeading title={"Question " + (index + 1)} />
      <Container maxWidth="lg" disableGutters>
        <Stack spacing={1}>
          <EditQuestionCard
            quiz={quiz}
            question={question}
            activeStep={index + 1}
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
      </Container>
    </Stack>
  );
};

export default QuestionPage;
