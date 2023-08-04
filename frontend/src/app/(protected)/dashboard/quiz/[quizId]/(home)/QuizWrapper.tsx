"use client";
import { PageHeading } from "@/app/(components)/PageHeading";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { Quiz } from "@/interfaces/Quiz";
import { QuizProvider } from "../QuizContext";
import ChangeQuizBackgroundButton from "./ChangeQuizBackgroundButton";
import DeleteQuizBackgroundButton from "./DeleteQuizBackgroundButton";
import t from "./translations";

type Props = {
  children: React.ReactNode;
  quiz: Quiz;
};

const QuizWrapper = (props: Props) => {
  const { children, quiz } = props;

  return (
    <QuizProvider quiz={quiz}>
      <Stack spacing={1} alignItems="center">
        <PageHeading
          title={t.heading.title}
          description={
            <Stack spacing={1}>
              <Typography color="text.secondary">
                {t.heading.description}
              </Typography>
              <Box display="flex" justifyContent="flex-end">
                <Stack direction="row" spacing={1}>
                  <ChangeQuizBackgroundButton size="small" />
                  {quiz?.backgroundImageUrl ? (
                    <DeleteQuizBackgroundButton size="small" />
                  ) : null}
                </Stack>
              </Box>
            </Stack>
          }
        />
        <Container maxWidth="lg" disableGutters>
          {children}
        </Container>
      </Stack>
    </QuizProvider>
  );
};

export default QuizWrapper;
