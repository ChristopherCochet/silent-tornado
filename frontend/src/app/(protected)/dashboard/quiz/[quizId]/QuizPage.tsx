"use client";
import { PageHeading } from "@/app/(components)/PageHeading";
import { Quiz } from "@/interfaces/Quiz";
import { User } from "@/interfaces/User";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import QuizOverviewList from "./(home)/QuizOverviewList";
import QuizSettingsCard from "./(home)/QuizSettingsCard";

type Props = {
  quiz: Quiz;
  me: User;
};

const QuizPage = (props: Props) => {
  const { quiz, me } = props;

  return (
    <Stack spacing={1} alignItems="center">
      <PageHeading
        title="Editor"
        description={
          <Typography color="text.secondary">
            This is the editor page. You can update the quiz settings and
            introduction, and add questions here. The stepper below is a preview
            of the quiz.
          </Typography>
        }
      />
      <Container maxWidth="lg" disableGutters>
        <Stack spacing={2}>
          <QuizOverviewList quiz={quiz} />
          <Divider />
          <QuizSettingsCard quiz={quiz} />
        </Stack>
      </Container>
    </Stack>
  );
};

export default QuizPage;
