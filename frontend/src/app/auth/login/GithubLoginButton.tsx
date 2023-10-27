"use client";
import { useNavigation } from "@/hooks/navigation";
import { githubLogin } from "@/services/auth.client";
import { GitHub } from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";

const GithubLoginButton = () => {
  const router = useNavigation();

  const { mutateAsync, isPending } = useMutation<void, AxiosError>({
    mutationFn: async () => {
      const response = await githubLogin();

      if (!response.url) return;

      router.push(response.url);
    },
    onError: (error) => {
      console.log(error);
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
      onClick={async () => await mutateAsync()}
      loading={isPending}
      size="large"
    >
      Login with Github
    </LoadingButton>
  );
};

export default GithubLoginButton;
