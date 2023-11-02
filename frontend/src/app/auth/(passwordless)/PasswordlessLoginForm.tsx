"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import {
  PasswordlessLoginInput,
  passwordlessLogin,
} from "@/services/auth.client";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import t from "../translations";

const PasswordlessLoginForm = () => {
  const router = useNavigation();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const { control, handleSubmit } = useForm<Partial<PasswordlessLoginInput>>({
    mode: "onChange",
    defaultValues: {
      email: searchParams.get("email")?.toString() || "",
    },
  });

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams);
      params.set(name, value);

      return params.toString();
    },
    [searchParams]
  );

  const { showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation<
    void,
    AxiosError,
    PasswordlessLoginInput
  >({
    mutationFn: async (data) => {
      await passwordlessLogin(data);
    },
    onSuccess: () => {
      router.push(pathname + "?" + createQueryString("success", "true"));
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

  const onSubmit = async (data: PasswordlessLoginInput) => {
    if (!data) return;
    mutate(data);
  };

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
      />
      <LoadingButton
        type="submit"
        fullWidth
        variant="contained"
        loading={isLoading}
        sx={{ mt: 1, mb: 2 }}
        size="large"
      >
        {t.login.button}
      </LoadingButton>
    </Box>
  );
};

export default PasswordlessLoginForm;
