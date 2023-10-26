"use client";

import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import { updateQuiz } from "@/services/quiz.client";
import Edit from "@mui/icons-material/Edit";
import LoadingButton from "@mui/lab/LoadingButton";
import Button, { ButtonProps } from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useMutation } from "@tanstack/react-query";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import t from "./translations";

type Props = Omit<ButtonProps, "onClick" | "startIcon"> & {
  quiz: Quiz;
};

const EditQuizButton = (props: Props) => {
  const { quiz, ...rest } = props;

  const [editQuizDialogOpen, setEditQuizDialogOpen] = useState(false);

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutateAsync, isPending: isLoading } = useMutation({
    mutationFn: async (data: Partial<Quiz>) => await updateQuiz(quiz.id, data),
    onSuccess: () => {
      showSuccessSnackbar(t.editQuizDialog.toast.success);
      startTransition(() => {
        router.refresh();
      });
    },
    onError: () => {
      showErrorSnackbar(t.editQuizDialog.toast.error);
    },
  });

  const isMutating = isPending || isLoading;

  const defaultValues = {
    ...quiz,
  };

  const onSubmit = async (data: Partial<Quiz>) => {
    await mutateAsync(data);
    setEditQuizDialogOpen(false);
  };

  const {
    control,
    reset,
    handleSubmit,
    formState: { isValid, isDirty },
  } = useForm({
    defaultValues,

    mode: "onChange",
  });

  const onEnter = () => {
    // unfortunately, the timeout is needed due to a limitation of
    // react-hook-form and MUI dialogs
    setTimeout(() => {
      reset(defaultValues);
    }, 100);
  };

  return (
    <>
      <Button
        variant="outlined"
        size="small"
        color="secondary"
        onClick={() => setEditQuizDialogOpen(true)}
        startIcon={<Edit />}
        {...rest}
      >
        {t.common.edit}
      </Button>
      <Dialog
        open={editQuizDialogOpen}
        onClose={() => setEditQuizDialogOpen(false)}
        TransitionProps={{ onEnter }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{t.editQuizDialog.title}</DialogTitle>
        <DialogContent>
          <DialogContentText>{t.editQuizDialog.message}</DialogContentText>
          <form onSubmit={handleSubmit(onSubmit)} id="edit-quiz-form">
            <TextFieldController
              control={control}
              name="title"
              label={t.editQuizDialog.input.title.label}
              required
              helperText={t.editQuizDialog.input.title.helperText}
              sx={{
                mt: 1,
              }}
              fullWidth
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={() => setEditQuizDialogOpen(false)}>
            {t.common.cancel}
          </Button>
          <LoadingButton
            type="submit"
            form={"edit-quiz-form"}
            disabled={!isValid || !isDirty || isMutating}
            loading={isMutating}
          >
            {t.common.save}
          </LoadingButton>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default EditQuizButton;
