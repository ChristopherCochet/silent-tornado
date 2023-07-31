"use client";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import { deleteQuizBackground } from "@/services/quiz.client";
import RemoveFromQueueIcon from "@mui/icons-material/RemoveFromQueue";
import LoadingButton, { LoadingButtonProps } from "@mui/lab/LoadingButton";
import { useMutation } from "@tanstack/react-query";
import { useState, useTransition } from "react";

type Props = LoadingButtonProps & {
  quiz: Quiz;
};

const DeleteQuizBackgroundButton = (props: Props) => {
  const { quiz } = props;

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isLoading } = useMutation({
    mutationFn: async () => {
      await deleteQuizBackground(quiz.id);
    },
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Quiz background removed");
      });
    },
    onError: () => {
      showErrorSnackbar("Failed to remove quiz background");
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
        Remove background
      </LoadingButton>
      <ConfirmationDialog
        open={openDeleteDialog}
        title="Remove background"
        message="Are you sure you want to remove the background?"
        onCancel={handleCloseDeleteDialog}
        onContinue={handleConfirmDelete}
        careful
      />
    </>
  );
};

export default DeleteQuizBackgroundButton;
