"use client";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { useToast } from "@/hooks/toast";
import { Quiz } from "@/interfaces/Quiz";
import { deleteQuiz } from "@/services/quiz.client";
import DeleteIcon from "@mui/icons-material/Delete";
import Button from "@mui/material/Button";
import { useMutation } from "@tanstack/react-query";
import { useState, useTransition } from "react";
import t from "./translations";

type Props = {
  quiz: Quiz;
};

const DeleteQuizButton = (props: Props) => {
  const { quiz } = props;
  const [deleteQuizDialogOpen, setDeleteQuizDialogOpen] = useState(false);

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();

  const { showSuccessToast, showErrorToast } = useToast();

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async () => await deleteQuiz(quiz.id),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        setDeleteQuizDialogOpen(false);
        showSuccessToast(t.deleteQuizDialog.toast.success);
      });
    },
    onError: () => {
      showErrorToast(t.deleteQuizDialog.toast.error);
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
        {t.common.delete}
      </Button>
      <ConfirmationDialog
        title={t.deleteQuizDialog.title}
        message={t.deleteQuizDialog.message}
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
