"use client";

import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import { addQuestion } from "@/services/question.client";
import Add from "@mui/icons-material/Add";
import LoadingButton, { LoadingButtonProps } from "@mui/lab/LoadingButton";
import { useMutation } from "@tanstack/react-query";

import { useTransition } from "react";

type Props = LoadingButtonProps & {
  quiz: Quiz;
};

const AddQuestionButton = (props: Props) => {
  const { quiz, ...rest } = props;
  const [isPending, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isLoading } = useMutation({
    mutationFn: async (quizId: string) => await addQuestion({ quizId }),
    onSuccess: (question) => {
      startTransition(() => {
        if (!question) {
          throw new Error("Failed to add question");
        }
        router.refresh();
        showSuccessSnackbar("Question added successfully");
        router.push(`/dashboard/quiz/${quiz.id}/question/${question.id}`);
      });
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
    },
  });

  const isMutating = isLoading || isPending;

  const router = useNavigation();

  const handleClick = () => {
    mutate(quiz.id);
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
