"use client";

import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import { addQuestion } from "@/services/question.client";
import Add from "@mui/icons-material/Add";
import LoadingButton, { LoadingButtonProps } from "@mui/lab/LoadingButton";

import { useState, useTransition } from "react";

type Props = LoadingButtonProps & {
  quiz: Quiz;
};

const AddQuestionButton = (props: Props) => {
  const { quiz, ...rest } = props;
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();

  const isMutating = isLoading || isPending;
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const router = useNavigation();

  const handleClick = async () => {
    try {
      setIsLoading(true);
      const question = await addQuestion({ quizId: quiz.id });
      startTransition(() => {
        if (!question) {
          throw new Error("Failed to add question");
        }
        router.refresh();
        showSuccessSnackbar("Question added successfully");
        router.push(`/dashboard/quiz/${quiz.id}/question/${question.id}`);
      });
    } catch (error) {
      setIsLoading(false);
      showErrorSnackbar("Something went wrong, please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <LoadingButton
        variant="contained"
        startIcon={<Add />}
        onClick={() => {
          handleClick();
        }}
        disabled={isMutating}
        loading={isMutating}
        {...rest}
      >
        Add Question
      </LoadingButton>
    </div>
  );
};

export default AddQuestionButton;
