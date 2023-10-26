"use client";

import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { addQuestion } from "@/services/question.client";
import Add from "@mui/icons-material/Add";
import LoadingButton, { LoadingButtonProps } from "@mui/lab/LoadingButton";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import { useQuizContext } from "../QuizContext";
import t from "./translations";

type Props = LoadingButtonProps & {};

const AddQuestionButton = (props: Props) => {
  const { ...rest } = props;

  const { quiz } = useQuizContext();

  const [isPending, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async (quizId: string) => await addQuestion({ quizId }),
    onSuccess: (question) => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.addQuestion.toast.success);
        router.push(`/dashboard/quiz/${quiz.id}/question/${question.id}`);
      });
    },
    onError: () => {
      showErrorSnackbar(t.addQuestion.toast.error);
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
        {t.addQuestion.title}
      </LoadingButton>
    </div>
  );
};

export default AddQuestionButton;
