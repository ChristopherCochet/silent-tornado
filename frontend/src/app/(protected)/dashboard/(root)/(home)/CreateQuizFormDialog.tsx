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

interface CreateQuizFormDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CreateQuizFormDialog(props: CreateQuizFormDialogProps) {
  const { open, onClose } = props;

  const router = useNavigation();
  const [isPending, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isLoading } = useMutation({
    mutationFn: async (data: CreateQuizInput) => await createQuiz(data),
    onSuccess: (quiz) => {
      onClose();
      showSuccessSnackbar("Quiz created successfully");
      startTransition(() => {
        router.refresh();
      });
      router.push(`/dashboard/quiz/${quiz.id}`);
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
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
        <DialogTitle>Create Quiz</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Please enter the title of the quiz.
          </DialogContentText>
          <Stack spacing={1} mt={2}>
            <TextFieldController
              name="title"
              label="Title"
              variant="outlined"
              placeholder="My new quiz"
              control={control}
              required
              fullWidth
              helperText="The title of the quiz"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <LoadingButton
            type="submit"
            disabled={isMutating || !isValid}
            loading={isMutating}
          >
            Create
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
