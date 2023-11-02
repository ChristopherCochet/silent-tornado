"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import {
  PasswordlessRegisterInput,
  passwordlessRegister,
} from "@/services/auth.client";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import t from "../translations";
import PasswordlessSignupFormSuccess from "./PasswordlessSignupFormSuccess";

const PasswordlessSignupForm = () => {
  const router = useNavigation();

  const [isSuccess, setIsSuccess] = useState(false);

  const { showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation<
    void,
    AxiosError,
    PasswordlessRegisterInput
  >({
    mutationFn: async (data) => {
      await passwordlessRegister(data);
    },
    onSuccess: () => {
      setIsSuccess(true);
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
  } = useForm<Partial<PasswordlessRegisterInput>>({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: router.searchParams.get("email")?.toString() || "",
      companyName: "",
    },
  });

  const onSubmit = async (data: PasswordlessRegisterInput) => {
    mutate(data);
  };

  if (isSuccess) {
    return <PasswordlessSignupFormSuccess />;
  }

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
          disabled={isSuccess}
          helperText={t.signup.input.email.helperText}
        />
        <TextFieldController
          control={control}
          name="name"
          required
          fullWidth
          id="name"
          label={t.signup.input.fullName.label}
          placeholder="John Doe"
          disabled={isSuccess}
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
          disabled={isSuccess}
          helperText={t.signup.input.companyName.helperText}
        />
      </Stack>

      <LoadingButton
        type="submit"
        fullWidth
        variant="contained"
        loading={isLoading}
        sx={{ mt: 1, mb: 2 }}
        disabled={isSuccess || !isValid}
      >
        {t.signup.button}
      </LoadingButton>
    </Box>
  );
};

export default PasswordlessSignupForm;
