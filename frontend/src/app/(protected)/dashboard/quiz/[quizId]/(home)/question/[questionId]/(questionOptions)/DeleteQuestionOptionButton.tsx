"use client";

import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { QuestionOption } from "@/interfaces/QuestionOption";
import { deleteQuestionOption } from "@/services/questionOptions.client";
import Delete from "@mui/icons-material/Delete";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import t from "../translations";

type Props = IconButtonProps & {
  option: QuestionOption;
};

const DeleteQuestionOptionButton = (props: Props) => {
  const { option } = props;
  const router = useNavigation();
  const [isPending, startTransition] = useTransition();

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async () => await deleteQuestionOption(option.id),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.deleteAnswerOption.toast.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.deleteAnswerOption.toast.error);
    },
  });

  const isMutating = isLoading || isPending;

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();
  const handleClickDelete = async () => {
    mutate();
  };
  return (
    <IconButton onClick={handleClickDelete} disabled={isMutating}>
      <Delete />
    </IconButton>
  );
};

export default DeleteQuestionOptionButton;
