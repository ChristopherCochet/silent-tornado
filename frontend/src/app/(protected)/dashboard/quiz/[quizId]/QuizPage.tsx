"use client";
import { PageHeading } from "@/app/(components)/PageHeading";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import QuizIntroductionCard from "./(home)/QuizIntroductionCard";
import ChangeQuizBackgroundButton from "./(layout)/ChangeQuizBackgroundButton";
import DeleteQuizBackgroundButton from "./(layout)/DeleteQuizBackgroundButton";
import AddQuestionButton from "./question/AddQuestionButton";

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
    <Stack spacing={1} alignItems="center">
      <PageHeading
        title="Editor"
        description={
          <Stack spacing={1}>
            <Typography color="text.secondary">
              This is the editor page. You can update the quiz settings and
              introduction, and add questions here. The stepper below is a
              preview of the quiz.
            </Typography>
            <Box display="flex" justifyContent="flex-end">
              <Stack direction="row" spacing={1}>
                <ChangeQuizBackgroundButton quiz={quiz} size="small" />
                {quiz?.backgroundImageUrl ? (
                  <DeleteQuizBackgroundButton quiz={quiz} size="small" />
                ) : null}
              </Stack>
            </Box>
          </Stack>
        }
      />
      <Container maxWidth="lg" disableGutters>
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
      </Container>
    </Stack>
  );
};

export default QuizPage;
