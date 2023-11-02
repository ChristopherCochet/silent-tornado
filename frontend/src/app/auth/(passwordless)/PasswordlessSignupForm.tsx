"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useToast } from "@/hooks/toast";
import {
  PasswordlessRegisterInput,
  passwordlessRegister,
} from "@/services/auth.client";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import t from "../translations";

const PasswordlessSignupForm = () => {
  const router = useNavigation();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const { showErrorToast } = useToast();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams);
      params.set(name, value);

      return params.toString();
    },
    [searchParams]
  );

  const { mutate, isPending: isLoading } = useMutation<
    void,
    AxiosError,
    PasswordlessRegisterInput
  >({
    mutationFn: async (data) => {
      await passwordlessRegister(data);
    },
    onSuccess: () => {
      router.push(pathname + "?" + createQueryString("success", "true"));
    },
    onError: (error, variables) => {
      if (error.response?.status === 409) {
        showErrorToast(t.signup.toast.error.accountAlreadyExists);
        router.push("/auth/login?email=" + encodeURIComponent(variables.email));
      } else {
        showErrorToast(t.signup.toast.error.generic);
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
          helperText={t.signup.input.companyName.helperText}
        />
      </Stack>

      <LoadingButton
        type="submit"
        fullWidth
        variant="contained"
        loading={isLoading}
        sx={{ mt: 1, mb: 2 }}
        disabled={!isValid}
      >
        {t.signup.button}
      </LoadingButton>
    </Box>
  );
};

export default PasswordlessSignupForm;
