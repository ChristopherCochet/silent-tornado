"use client";

import { PageHeading } from "@/app/(components)/PageHeading";
import { Quiz } from "@/interfaces/Quiz";
import replacePlaceholders from "@/utils/replacePlaceholders";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import CreateQuizButton from "./CreateQuizButton";
import DashboardQuizzesEmpty from "./DashboardQuizzesEmpty";
import QuizContainer from "./QuizContainer";
import t from "./translations";

interface Props {
  quizzes: Quiz[];
  quizzesCap: number;
}

export const DashboardHome = (props: Props) => {
  const { quizzes, quizzesCap } = props;

  const hasQuizzes = quizzes && quizzes.length > 0;
  const quizzesCapExceeded = quizzesCap === 0 && quizzes.length >= quizzesCap;

  return (
    <Stack
      spacing={1}
      sx={{
        width: "100%",
      }}
    >
      <PageHeading
        title={t.heading.title}
        description={replacePlaceholders(t.heading.description, {
          quizCount: quizzes.length.toString(),
          quizCap: (quizzesCap + quizzes.length).toString(),
        })}
      />

      {quizzesCapExceeded && (
        <Alert
          severity="warning"
          variant="outlined"
          sx={{
            width: "100%",
          }}
        >
          {t.capExceededAlert.message}
        </Alert>
      )}

      {hasQuizzes ? (
        <Stack spacing={1}>
          <QuizContainer quizzes={quizzes} />
          {!quizzesCapExceeded && <CreateQuizButton size="large" />}
        </Stack>
      ) : (
        <DashboardQuizzesEmpty />
      )}
    </Stack>
  );
};
