"use client";
import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { acceptInvite, AcceptInviteInput } from "@/services/company.client";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import t from "../translations";
import AcceptInviteFormSuccess from "./AcceptInviteFormSuccess";

const AcceptInviteForm = () => {
  const router = useNavigation();

  const [isSuccess, setIsSuccess] = useState(false);

  const { showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation<
    void,
    AxiosError,
    AcceptInviteInput
  >({
    mutationFn: async (data) => {
      await acceptInvite(data);
    },
    onSuccess: () => {
      setIsSuccess(true);
    },
    onError: (error, variables) => {
      showErrorSnackbar(t.acceptInvite.toast.error.generic);
    },
  });

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<Partial<AcceptInviteInput>>({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: router.searchParams.get("email")?.toString() || "",
      inviteCode: router.searchParams.get("inviteCode")?.toString() || "",
    },
  });

  const onSubmit = async (data: AcceptInviteInput) => {
    console.log(data);
    mutate(data);
  };
  return (
    <>
      {isSuccess ? (
        <AcceptInviteFormSuccess />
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
            {t.acceptInvite.text.title}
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
            {t.acceptInvite.text.description}
          </Typography>

          <Box
            component="form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            sx={{ mt: 2 }}
            width="100%"
          >
            <Stack spacing={1.5}>
              <TextFieldController
                control={control}
                name="name"
                required
                fullWidth
                id="name"
                label={t.acceptInvite.input.fullName.label}
                placeholder="John Doe"
                disabled={isSuccess}
                helperText={t.acceptInvite.input.fullName.helperText}
              />
              <EmailAddressController
                control={control}
                name="email"
                required
                fullWidth
                id="email"
                label={t.acceptInvite.input.email.label}
                placeholder="name@example.com"
                autoComplete="email"
                type="email"
                disabled
                helperText={t.acceptInvite.input.email.helperText}
              />

              <TextFieldController
                control={control}
                name="inviteCode"
                required
                fullWidth
                id="inviteCode"
                label={t.acceptInvite.input.token.label}
                disabled
                helperText={t.acceptInvite.input.token.helperText}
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
              {t.acceptInvite.button}
            </LoadingButton>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              {t.signup.accountAlreadyExists.text}{" "}
              <Link href="/auth/login">
                {t.signup.accountAlreadyExists.link}
              </Link>
            </Typography>
          </Box>
        </Box>
      )}
    </>
  );
};

export default AcceptInviteForm;
