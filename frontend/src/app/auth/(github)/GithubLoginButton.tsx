"use client";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { githubLogin } from "@/services/auth.client";
import { GitHub } from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useState } from "react";

const GithubLoginButton = () => {
  const router = useNavigation();
  const { showErrorSnackbar } = useSnackbar();
  const [isLoading, setIsLoading] = useState(false);

  const { mutateAsync } = useMutation<void, AxiosError>({
    mutationFn: async () => {
      const response = await githubLogin();

      if (!response.url) throw new Error("No url returned from server");

      router.push(response.url);
    },
    onError: (error) => {
      console.log(error);
      showErrorSnackbar("An error occurred while logging in with Github");
    },
  });

  return (
    <LoadingButton
      variant="outlined"
      color="inherit"
      sx={{
        mt: 2,
        width: "100%",
      }}
      startIcon={<GitHub />}
      onClick={async () => {
        setIsLoading(true);
        await mutateAsync();
        setIsLoading(false);
      }}
      loading={isLoading}
      size="large"
    >
      Login with Github
    </LoadingButton>
  );
};

export default GithubLoginButton;
