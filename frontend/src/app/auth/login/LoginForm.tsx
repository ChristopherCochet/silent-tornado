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
import PasswordlessLoginForm from "../(passwordless)/PasswordlessLoginForm";
import EmailPasswordLoginForm from "../(with-email-password)/EmailPasswordLoginForm";
import t from "../translations";
import LoginFormSuccess from "./LoginFormSuccess";

const LoginForm = () => {
  const searchParams = useSearchParams();

  const success = searchParams.get("success") === "true";

  const authProviders = config.authProviders;

  const authProviderCount = Object.values(authProviders).filter(
    (value) => value
  ).length;

  if (success) {
    return <LoginFormSuccess />;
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
              children: <PasswordlessLoginForm />,
            },
            {
              label: "Email/Password",
              children: <EmailPasswordLoginForm />,
            },
          ]}
          sx={{
            width: "100%",
            mt: 3,
          }}
        />
      )}

      {authProviders.passwordless && !authProviders.withEmailPassword && (
        <PasswordlessLoginForm />
      )}

      {authProviders.withEmailPassword && !authProviders.passwordless && (
        <EmailPasswordLoginForm />
      )}
      <Box mt={2}>
        <Typography variant="body2" color="text.secondary">
          {t.login.noAccount.text}{" "}
          <Link href="/auth/signup">{t.login.noAccount.link}</Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default LoginForm;
