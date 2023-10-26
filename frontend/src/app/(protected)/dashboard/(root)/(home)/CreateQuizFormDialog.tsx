"use client";

import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { CreateQuizInput, createQuiz } from "@/services/quiz.client";
import LoadingButton from "@mui/lab/LoadingButton";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import t from "./translations";

interface CreateQuizFormDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CreateQuizFormDialog(props: CreateQuizFormDialogProps) {
  const { open, onClose } = props;

  const router = useNavigation();
  const [isPending, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async (data: CreateQuizInput) => await createQuiz(data),
    onSuccess: (quiz) => {
      onClose();
      showSuccessSnackbar(t.createQuizDialog.toast.success);
      startTransition(() => {
        router.refresh();
      });
      router.push(`/dashboard/quiz/${quiz.id}`);
    },
    onError: () => {
      showErrorSnackbar(t.createQuizDialog.toast.error);
    },
  });

  const isMutating = isLoading || isPending;

  const defaultValues: CreateQuizInput = {
    title: "",
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<CreateQuizInput>({
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = (input: CreateQuizInput) => {
    mutate(input);
  };

  const onEnter = () => {
    // unfortunately, the timeout is needed due to a limitation of
    // react-hook-form and MUI dialogs
    setTimeout(() => {
      reset(defaultValues);
    }, 100);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      TransitionProps={{ onEnter }}
      fullWidth
      maxWidth="sm"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>{t.createQuizDialog.title}</DialogTitle>
        <DialogContent>
          <DialogContentText>{t.createQuizDialog.message}</DialogContentText>
          <Stack spacing={1} mt={2}>
            <TextFieldController
              name="title"
              label={t.createQuizDialog.input.title.label}
              variant="outlined"
              control={control}
              required
              fullWidth
              helperText={t.createQuizDialog.input.title.helperText}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="inherit">
            {t.common.cancel}
          </Button>
          <LoadingButton
            type="submit"
            disabled={isMutating || !isValid}
            loading={isMutating}
          >
            {t.common.create}
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
