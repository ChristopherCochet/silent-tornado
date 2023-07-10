"use client";

import { PageHeading } from "@/app/(components)/PageHeading";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import EditQuizIntroductionCard from "./EditQuizIntroductionCard";

type Props = {
  quiz: Quiz;
};

const QuizIntroductionPage = (props: Props) => {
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
      <PageHeading title="Introduction" />
      <Container maxWidth="lg" disableGutters>
        <EditQuizIntroductionCard
          quiz={quiz}
          activeStep={0}
          setActiveStep={handleSetActiveStep}
          totalSteps={totalSteps}
          companyLogo={""}
        />
      </Container>
    </Stack>
  );
};

export default QuizIntroductionPage;
