"use client";

import Tabs from "@/app/(components)/(tabs)/Tabs";
import { config } from "@/config";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import GithubLoginButton from "../(github)/GithubLoginButton";
import PasswordlessSignupForm from "../(passwordless)/PasswordlessSignupForm";
import EmailPasswordSignupForm from "../(with-email-password)/EmailPasswordSignupForm";
import t from "../translations";
import SignUpFormSuccess from "./SignupFormSuccess";

const SignupForm = () => {
  const searchParams = useSearchParams();

  const success = searchParams.get("success") === "true";

  const authProviders = config.authProviders;

  const authProviderCount = Object.values(authProviders).filter(
    (value) => value
  ).length;

  if (success) {
    return <SignUpFormSuccess />;
  }
  return (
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
        {t.signup.text.title}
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
        {t.signup.text.description}
      </Typography>

      {authProviders.github && <GithubLoginButton />}
      {authProviders.github && authProviderCount !== 1 && (
        <Stack
          direction="row"
          alignItems="center"
          sx={{
            mt: 3,
            width: "100%",
          }}
          spacing={2}
        >
          <Divider
            sx={{
              flex: 1,
            }}
          />
          <Typography
            sx={{
              width: "fit-content",
            }}
          >
            OR
          </Typography>
          <Divider
            sx={{
              flex: 1,
            }}
          />
        </Stack>
      )}

      {authProviders.passwordless && authProviders.withEmailPassword && (
        <Tabs
          tabs={[
            {
              label: "Passwordless",
              children: <PasswordlessSignupForm />,
            },
            {
              label: "Email/Password",
              children: <EmailPasswordSignupForm />,
            },
          ]}
          sx={{
            width: "100%",
            mt: 3,
          }}
        />
      )}

      {authProviders.passwordless && !authProviders.withEmailPassword && (
        <PasswordlessSignupForm />
      )}

      {authProviders.withEmailPassword && !authProviders.passwordless && (
        <EmailPasswordSignupForm />
      )}

      <Box mt={2}>
        <Typography variant="body2" color="text.secondary">
          {t.signup.accountAlreadyExists.text}{" "}
          <Link href="/auth/login">{t.signup.accountAlreadyExists.link}</Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default SignupForm;
