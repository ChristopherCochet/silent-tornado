"use client";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import AddQuestionButton from "./AddQuestionButton";
import QuizIntroductionCard from "./QuizIntroductionCard";

const QuizPage = () => {
  return (
    <Stack spacing={1}>
      <QuizIntroductionCard />
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <AddQuestionButton />
      </Box>
    </Stack>
  );
};

export default QuizPage;
