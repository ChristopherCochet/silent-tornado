"use client";

import { PageHeading } from "@/app/(components)/PageHeading";
import { Question } from "@/interfaces/Question";
import { Quiz } from "@/interfaces/Quiz";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import EditQuestionCard from "../EditQuestionCard";

type Props = {
  quiz: Quiz;
  question: Question;
};

const QuestionPage = (props: Props) => {
  const { quiz, question } = props;

  const index = (quiz.questions || []).findIndex((q) => q.id === question.id);

  return (
    <Stack spacing={1} alignItems="center">
      <PageHeading title={"Question " + (index + 1)} />
      <Container maxWidth="lg" disableGutters>
        <EditQuestionCard
          quiz={quiz}
          question={question}
          activeStep={1}
          setActiveStep={() => {}}
          totalSteps={(quiz?.questions || []).length || 0}
        />
      </Container>
    </Stack>
  );
};

export default QuestionPage;
