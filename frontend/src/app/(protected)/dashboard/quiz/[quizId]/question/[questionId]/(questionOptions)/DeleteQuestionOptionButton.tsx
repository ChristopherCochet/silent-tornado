"use client";

import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { QuestionOption } from "@/interfaces/QuestionOption";
import { deleteQuestionOption } from "@/services/questionOptions.client";
import Delete from "@mui/icons-material/Delete";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";

type Props = IconButtonProps & {
  option: QuestionOption;
};

const DeleteQuestionOptionButton = (props: Props) => {
  const { option } = props;
  const router = useNavigation();
  const [isPending, startTransition] = useTransition();

  const { mutate, isLoading } = useMutation({
    mutationFn: async () => await deleteQuestionOption(option.id),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Option deleted successfully");
      });
    },
    onError: () => {
      showErrorSnackbar("Failed to delete option");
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
