"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { PasswordController } from "@/app/(components)/(input)/PasswordController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import {
  EmailPasswordLoginInput,
  withEmailPasswordLogin,
} from "@/services/auth.client";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import t from "../translations";

const EmailPasswordLoginForm = () => {
  const router = useNavigation();

  const [isPending, startTransition] = useTransition();

  const { control, handleSubmit } = useForm<Partial<EmailPasswordLoginInput>>({
    mode: "onChange",
    defaultValues: {
      email: router.searchParams.get("email")?.toString() || "",
    },
  });

  const { showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation<
    void,
    AxiosError,
    EmailPasswordLoginInput
  >({
    mutationFn: async (data) => {
      await withEmailPasswordLogin(data);
    },
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
      });

      router.push("/dashboard");
    },
    onError: (error, variables) => {
      if (error.response?.status === 404) {
        showErrorSnackbar(t.login.toast.error.noAccountFound);
        router.push(
          "/auth/signup?email=" + encodeURIComponent(variables.email)
        );
      } else {
        showErrorSnackbar(t.login.toast.error.generic);
      }
    },
  });

  const onSubmit = async (data: EmailPasswordLoginInput) => {
    if (!data) return;
    mutate(data);
  };

  const isMutating = isPending || isLoading;

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} width="100%">
      <EmailAddressController
        control={control}
        name="email"
        margin="normal"
        required
        fullWidth
        label={t.login.input.email.label}
        helperText={t.login.input.email.helperText}
        autoComplete="email"
        disabled={isMutating}
      />
      <PasswordController
        control={control}
        name="password"
        margin="normal"
        required
        fullWidth
        id="password"
        label={t.login.input.password.label}
        helperText={t.login.input.password.helperText}
        autoComplete="current-password"
        disabled={isMutating}
      />
      <LoadingButton
        type="submit"
        fullWidth
        variant="contained"
        loading={isMutating}
        sx={{ mt: 1, mb: 2 }}
        size="large"
      >
        {t.login.button}
      </LoadingButton>
    </Box>
  );
};

export default EmailPasswordLoginForm;
