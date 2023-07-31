"use client";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { deleteQuiz } from "@/services/quiz.client";
import DeleteIcon from "@mui/icons-material/Delete";
import Button from "@mui/material/Button";
import { useMutation } from "@tanstack/react-query";
import { useState, useTransition } from "react";

type Props = {
  quizId: string;
};

const DeleteQuizButton = (props: Props) => {
  const { quizId } = props;
  const [deleteQuizDialogOpen, setDeleteQuizDialogOpen] = useState(false);

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isLoading } = useMutation({
    mutationFn: async () => await deleteQuiz(quizId),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        setDeleteQuizDialogOpen(false);
        showSuccessSnackbar("Quiz updated successfully");
      });
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
    },
  });

  const isMutating = isLoading || isPending;

  const handleDelete = () => {
    mutate();
  };
  return (
    <div>
      <Button
        color="error"
        startIcon={<DeleteIcon />}
        onClick={() => setDeleteQuizDialogOpen(true)}
      >
        Delete
      </Button>
      <ConfirmationDialog
        title="Delete Quiz"
        message="Are you sure you want to delete this quiz?"
        open={deleteQuizDialogOpen}
        onCancel={() => setDeleteQuizDialogOpen(false)}
        onContinue={() => handleDelete()}
        careful
        waiting={isMutating}
      />
    </div>
  );
};

export default DeleteQuizButton;
