"use client";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { deleteQuizBackground } from "@/services/quiz.client";
import RemoveFromQueueIcon from "@mui/icons-material/RemoveFromQueue";
import LoadingButton, { LoadingButtonProps } from "@mui/lab/LoadingButton";
import { useMutation } from "@tanstack/react-query";
import { useState, useTransition } from "react";
import { useQuizContext } from "../QuizContext";
import t from "./translations";

type Props = LoadingButtonProps & {};

const DeleteQuizBackgroundButton = (props: Props) => {
  const { quiz } = useQuizContext();

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async () => {
      await deleteQuizBackground(quiz.id);
    },
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.deleteQuizBackground.toast.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.deleteQuizBackground.toast.error);
    },
  });

  const isMutating = isLoading || isPending;

  const handleClickOpenDeleteDialog = () => {
    setOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
  };

  const handleConfirmDelete = () => {
    mutate();
    handleCloseDeleteDialog();
  };

  return (
    <>
      <LoadingButton
        variant="outlined"
        color="error"
        startIcon={<RemoveFromQueueIcon />}
        onClick={handleClickOpenDeleteDialog}
        loading={isMutating}
      >
        {t.deleteQuizBackground.title}
      </LoadingButton>
      <ConfirmationDialog
        open={openDeleteDialog}
        title={t.deleteQuizBackground.title}
        message={t.deleteQuizBackground.message}
        onCancel={handleCloseDeleteDialog}
        onContinue={handleConfirmDelete}
        careful
      />
    </>
  );
};

export default DeleteQuizBackgroundButton;
