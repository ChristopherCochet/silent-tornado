"use client";

import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { QuestionOption } from "@/interfaces/QuestionOption";
import { deleteQuestionOption } from "@/services/questionOptions.client";
import Delete from "@mui/icons-material/Delete";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import { useState, useTransition } from "react";

type Props = IconButtonProps & {
  option: QuestionOption;
};

const DeleteQuestionOptionButton = (props: Props) => {
  const { option } = props;
  const router = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const isMutating = isLoading || isPending;

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();
  const handleClickDelete = async () => {
    try {
      setIsLoading(true);
      await deleteQuestionOption(option.id);
      setIsLoading(false);
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Option deleted successfully");
      });
    } catch (error) {
      setIsLoading(false);
      showErrorSnackbar("Failed to delete option");
    }
  };
  return (
    <IconButton onClick={handleClickDelete} disabled={isMutating}>
      <Delete />
    </IconButton>
  );
};

export default DeleteQuestionOptionButton;
