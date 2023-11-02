"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";

import { PasswordController } from "@/app/(components)/(input)/PasswordController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import {
  EmailPasswordRegisterInput,
  withEmailPasswordRegister,
} from "@/services/auth.client";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import t from "../translations";

const EmailPasswordSignupForm = () => {
  const router = useNavigation();

  const [isPending, startTransition] = useTransition();

  const { showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation<
    void,
    AxiosError,
    EmailPasswordRegisterInput
  >({
    mutationFn: async (data) => {
      await withEmailPasswordRegister(data);
    },
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
      });

      router.push("/dashboard");
    },
    onError: (error, variables) => {
      if (error.response?.status === 409) {
        showErrorSnackbar(t.signup.toast.error.accountAlreadyExists);
        router.push("/auth/login?email=" + encodeURIComponent(variables.email));
      } else {
        showErrorSnackbar(t.signup.toast.error.generic);
      }
    },
  });

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<Partial<EmailPasswordRegisterInput>>({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: router.searchParams.get("email")?.toString() || "",
      companyName: "",
    },
  });

  const onSubmit = async (data: EmailPasswordRegisterInput) => {
    mutate(data);
  };

  const isMutating = isPending || isLoading;

  return (
    <Box
      component="form"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      sx={{ mt: 2 }}
      width="100%"
    >
      <Stack spacing={1.5}>
        <EmailAddressController
          control={control}
          name="email"
          required
          fullWidth
          id="email"
          label={t.signup.input.email.label}
          placeholder="name@example.com"
          autoComplete="email"
          type="email"
          disabled={isMutating}
          helperText={t.signup.input.email.helperText}
        />
        <PasswordController
          control={control}
          name="password"
          required
          fullWidth
          id="password"
          label={t.signup.input.password.label}
          autoComplete="current-password"
          type="password"
          disabled={isMutating}
          helperText={t.signup.input.password.helperText}
        />
        <TextFieldController
          control={control}
          name="name"
          required
          fullWidth
          id="name"
          label={t.signup.input.fullName.label}
          placeholder="John Doe"
          disabled={isMutating}
          helperText={t.signup.input.fullName.helperText}
        />
        <TextFieldController
          control={control}
          name="companyName"
          required
          fullWidth
          id="companyName"
          label={t.signup.input.companyName.label}
          placeholder="Acme Inc."
          disabled={isMutating}
          helperText={t.signup.input.companyName.helperText}
        />
      </Stack>

      <LoadingButton
        type="submit"
        fullWidth
        variant="contained"
        loading={isMutating}
        sx={{ mt: 1, mb: 2 }}
        disabled={isMutating || !isValid}
        size="large"
      >
        {t.signup.button}
      </LoadingButton>
    </Box>
  );
};

export default EmailPasswordSignupForm;
