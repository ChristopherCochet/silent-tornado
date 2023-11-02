"use client";

import t from "@/app/auth/translations";
import { useNavigation } from "@/hooks/navigation";
import { passwordlessVerifyLogin } from "@/services/auth.client";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useTransition } from "react";
import VerifyLoginError from "./VerifyLoginError";

type Props = {
  token: string;
};

const PasswordlessVerifyLogin = (props: Props) => {
  const { token } = props;
  const router = useNavigation();

  const [isPending, startTransition] = useTransition();

  const {
    mutate,
    isSuccess,
    isIdle,
    isPending: isLoading,
    isError,
    error,
  } = useMutation<any, AxiosError, string>({
    mutationFn: (token) => passwordlessVerifyLogin(token),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
      });
    },
  });

  const isMutating = isPending || isIdle || isLoading;

  useEffect(() => {
    mutate(token);
  }, [token]);

  return (
    <Box display="flex" justifyContent="center">
      <Grid container direction="column" spacing={4} alignItems="center">
        {isMutating && (
          <Grid
            item
            sx={{
              textAlign: "center",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                marginBottom: 2,
              }}
            >
              {isSuccess ? t.verifyLogin.success : t.verifyLogin.loading}
            </Typography>
            <CircularProgress size={48} />
          </Grid>
        )}
        {isError && (
          <VerifyLoginError
            error={
              error.response?.status === 401
                ? t.verifyLogin.error.invalidToken
                : t.verifyLogin.error.generic
            }
          />
        )}
      </Grid>
    </Box>
  );
};

export default PasswordlessVerifyLogin;
