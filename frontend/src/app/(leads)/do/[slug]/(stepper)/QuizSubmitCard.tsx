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

type Props = {
  submission: Submission;
};

const QuizSubmitCard = (props: Props) => {
  const { submission } = props;

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isLoading } = useMutation({
    mutationFn: async (data: Submission) => {
      await submitQuiz(submission.id, data);
    },
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Your quiz has been submitted!");
      });
      router.hardReload();
    },
    onError: () => {
      showErrorSnackbar("There was an error submitting your quiz.");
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
    mutate(data);
  };
  return (
    <Card
      sx={(theme) => ({
        [theme.breakpoints.up("sm")]: {
          width: "70%",
          margin: 0,
        },
        width: "100%",
        marginX: 2,
      })}
    >
      <CardHeader title={"Your report is ready!"} />
      <CardContent>
        <form id={"send-report-form"} onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2}>
            <Typography gutterBottom>
              Enter your email address to see how you did and get a customized
              report of your answers.
            </Typography>
            <EmailAddressController
              control={control}
              name="email"
              label="Email"
              required
              helperText="Please enter your email address"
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
                Send report
              </LoadingButton>
            </Box>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
};

export default QuizSubmitCard;
