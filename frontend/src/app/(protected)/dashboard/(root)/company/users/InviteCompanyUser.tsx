"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { inviteUser } from "@/services/company.client";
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

interface InviteCompanyUserDialogProps {
  open: boolean;
  onClose: () => void;
}

export function InviteCompanyUserDialog(props: InviteCompanyUserDialogProps) {
  const { open, onClose } = props;

  const router = useNavigation();
  const [isPending, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async (data: { email: string }) => await inviteUser(data.email),
    onSuccess: (quiz) => {
      onClose();
      //   showSuccessSnackbar(t.createQuizDialog.toast.success);
      startTransition(() => {
        router.refresh();
      });
    },
    onError: () => {
      //   showErrorSnackbar(t.createQuizDialog.toast.error);
    },
  });

  const isMutating = isLoading || isPending;

  const defaultValues: {
    email: string;
  } = {
    email: "",
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<{
    email: string;
  }>({
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = (input: { email: string }) => {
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
        <DialogTitle>{"Invite new user"}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {"Enter the email address of the user you want to invite."}
          </DialogContentText>
          <Stack spacing={1} mt={2}>
            <EmailAddressController
              name="email"
              //   label={t.createQuizDialog.input.title.label}
              label={"Email"}
              variant="outlined"
              control={control}
              required
              fullWidth
              helperText={
                "The user will receive an email with an invitation link."
              }
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="inherit">
            {"Cancel"}
          </Button>
          <LoadingButton
            type="submit"
            disabled={isMutating || !isValid}
            loading={isMutating}
          >
            {"Submit"}
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
