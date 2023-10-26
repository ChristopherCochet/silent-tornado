"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { LoginInput, login } from "@/services/auth.client";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import t from "../translations";
import LoginFormSuccess from "./LoginFormSuccess";

export default function LoginForm() {
  const router = useNavigation();

  const { control, handleSubmit } = useForm<Partial<LoginInput>>({
    mode: "onChange",
    defaultValues: {
      email: router.searchParams.get("email")?.toString() || "",
    },
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const { showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation<
    void,
    AxiosError,
    LoginInput
  >({
    mutationFn: async (data) => {
      await login(data);
    },
    onSuccess: () => {
      setIsSuccess(true);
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

  const onSubmit = async (data: LoginInput) => {
    if (!data) return;
    mutate(data);
  };

  return (
    <Grid container component="main" sx={{ height: "100vh" }}>
      <Grid
        item
        xs={12}
        md={5}
        component={Paper}
        elevation={6}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
        square
      >
        {isSuccess ? (
          <LoginFormSuccess />
        ) : (
          <Box
            sx={{
              my: 8,
              mx: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography component="h1" variant="h5">
              {t.login.text.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                textAlign: "center",
                mt: 1,
                width: "80%",
                color: "text.secondary",
              }}
            >
              {t.login.text.description}
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit(onSubmit)}
              sx={{ mt: 1 }}
              width="100%"
            >
              <EmailAddressController
                control={control}
                name="email"
                margin="normal"
                required
                fullWidth
                id="email"
                label={t.login.input.email.label}
                helperText={t.login.input.email.helperText}
                autoComplete="email"
                autoFocus
                disabled={isSuccess}
              />
              <LoadingButton
                type="submit"
                fullWidth
                variant="contained"
                loading={isLoading}
                sx={{ mt: 1, mb: 2 }}
                size="large"
                disabled={isSuccess}
              >
                {t.login.button}
              </LoadingButton>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">
                {t.login.noAccount.text}{" "}
                <Link href="/auth/signup">{t.login.noAccount.link}</Link>
              </Typography>
            </Box>
          </Box>
        )}
      </Grid>
      <Grid
        item
        xs={false}
        md={7}
        sx={{
          backgroundImage: "url(/images/backgrounds/login.webp)",
          backgroundRepeat: "no-repeat",
          backgroundColor: (t) =>
            t.palette.mode === "light"
              ? t.palette.grey[50]
              : t.palette.grey[900],
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
    </Grid>
  );
}
