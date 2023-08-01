"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { RegisterInput, register } from "@/services/auth.client";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import SignUpFormSuccess from "./SignupFormSuccess";

export default function SignupForm() {
  const router = useNavigation();

  const [isSuccess, setIsSuccess] = useState(false);

  const { showErrorSnackbar } = useSnackbar();

  const { mutate, isLoading } = useMutation<void, AxiosError, RegisterInput>({
    mutationFn: async (data) => {
      await register(data);
    },
    onSuccess: () => {
      setIsSuccess(true);
    },
    onError: (error, variables) => {
      if (error.response?.status === 409) {
        showErrorSnackbar(
          "An account already exists with this email. Please sign in!"
        );
        router.push("/auth/login?email=" + encodeURIComponent(variables.email));
      } else {
        showErrorSnackbar("Something went wrong, please try again later");
      }
    },
  });

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<Partial<RegisterInput>>({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: router.searchParams.get("email")?.toString() || "",
      companyName: "",
    },
  });

  const onSubmit = async (data: RegisterInput) => {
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
        square
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {isSuccess ? (
          <SignUpFormSuccess />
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
              Sign up for an account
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
              Welcome to Leadspotr! Fill in your details and signup! We&lsquo;ll
              send a magic link to your email for login.
            </Typography>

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
                  label="Email Address"
                  placeholder="name@example.com"
                  autoComplete="email"
                  type="email"
                  autoFocus
                  disabled={isSuccess}
                  helperText="Please enter your email address"
                />
                <TextFieldController
                  control={control}
                  name="name"
                  required
                  fullWidth
                  id="name"
                  label="Full name"
                  placeholder="John Doe"
                  disabled={isSuccess}
                  helperText="Please enter your full name"
                />
                <TextFieldController
                  control={control}
                  name="companyName"
                  required
                  fullWidth
                  id="companyName"
                  label="Company name"
                  placeholder="Acme Inc."
                  disabled={isSuccess}
                  helperText="Please enter your company name"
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
                Sign Up
              </LoadingButton>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Already have an account? <Link href="/auth/login">Sign in</Link>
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
          backgroundImage: "url(/images/backgrounds/register.webp)",
          backgroundRepeat: "no-repeat",
          backgroundColor: (t) =>
            t.palette.mode === "light"
              ? t.palette.grey[50]
              : t.palette.grey[900],
          backgroundSize: "cover",
        }}
      />
    </Grid>
  );
}
