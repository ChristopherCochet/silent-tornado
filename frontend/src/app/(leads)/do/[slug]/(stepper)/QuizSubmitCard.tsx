"use client";

import { EmailAddressController } from "@/app/(components)/(input)/EmailAddressController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Submission } from "@/interfaces/Submission";
import { submitQuiz } from "@/services/submission.client";
import Send from "@mui/icons-material/Send";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import t from "../translations";

type Props = {
  submission: Submission;
};

const QuizSubmitCard = (props: Props) => {
  const { submission } = props;

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutateAsync, isPending: isLoading } = useMutation({
    mutationFn: async (data: Submission) => {
      await submitQuiz(submission.id, data);
    },
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.stepper.quizSubmitCard.toast.success);
      });
      router.hardReload();
    },
    onError: () => {
      showErrorSnackbar(t.stepper.quizSubmitCard.toast.error);
    },
  });

  const isMutating = isLoading || isPending;

  const defaultValues = {
    ...submission,
  };

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<Partial<Submission>>({
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (data: Submission) => {
    await mutateAsync(data);
  };
  return (
    <Card
      sx={(theme) => ({
        [theme.breakpoints.up("sm")]: {
          width: "70%",
          margin: 0,
        },
        width: "95%",
      })}
    >
      <CardHeader title={t.stepper.quizSubmitCard.title} />
      <CardContent>
        <form id={"send-report-form"} onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2}>
            <Typography gutterBottom>
              {t.stepper.quizSubmitCard.description}
            </Typography>
            <EmailAddressController
              control={control}
              name="email"
              label={t.stepper.quizSubmitCard.input.email.label}
              required
              helperText={t.stepper.quizSubmitCard.input.email.helperText}
              autoComplete="email"
              autoFocus
              fullWidth
            />
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <LoadingButton
                loading={isMutating}
                disabled={!isValid || isMutating || !!submission.submittedDate}
                type="submit"
                variant="contained"
                startIcon={<Send />}
                form={"send-report-form"}
                color="primary"
              >
                {t.stepper.quizSubmitCard.button}
              </LoadingButton>
            </Box>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
};

export default QuizSubmitCard;
