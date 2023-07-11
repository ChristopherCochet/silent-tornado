"use client";
import CardWithBackground from "@/app/(components)/CardWithBackground";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import Box from "@mui/material/Box";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import AddQuestionButton from "../question/AddQuestionButton";
import QuizOverviewCard from "./QuizOverviewCard";

type Props = {
  quiz: Quiz;
};

const QuizOverviewList = (props: Props) => {
  const { quiz } = props;
  const router = useNavigation();

  return (
    <Stack spacing={1}>
      <CardWithBackground
        clickable
        onClick={() => router.push(`/dashboard/quiz/${quiz.id}/introduction`)}
        sx={{
          minHeight: 120,
        }}
      >
        <CardHeader title="Introduction" />
        <CardContent>{quiz.introduction}</CardContent>
      </CardWithBackground>
      {(quiz.questions || []).map((question, index) => {
        return (
          <QuizOverviewCard
            key={question.id}
            question={question}
            index={index}
          />
        );
      })}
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

export default QuizOverviewList;
