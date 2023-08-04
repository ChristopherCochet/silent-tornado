"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { LexicalControllerProps } from "@/app/(components)/(input)/LexicalController";
import { SliderRangeController } from "@/app/(components)/(input)/SliderRangeController";
import Tabs from "@/app/(components)/(tabs)/Tabs";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import { updateQuiz } from "@/services/quiz.client";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useTransition } from "react";
import { useQuizContext } from "../QuizContext";

const LexicalController = dynamic(
  () =>
    import("@/app/(components)/(input)/LexicalController").then(
      (mod) => mod.LexicalController
    ),
  {
    loading: () => <Skeleton variant="rounded" height={200} />,
  }
) as React.FC<LexicalControllerProps>;

export const QuizTierCard = () => {
  const { quiz } = useQuizContext();

  const [_, startTransition] = useTransition();
  const router = useNavigation();

  const { showErrorSnackbar } = useSnackbar();

  const { mutate } = useMutation({
    mutationFn: async (data: Partial<Quiz>) => await updateQuiz(quiz.id, data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
      });
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
    },
  });

  const defaultValues = {
    ...quiz,
    cutoffRange: [quiz.lowMediumCutoff || 30, quiz.mediumHighCutoff || 70],
  };

  const { control } = useAutosaveForm({
    defaultValues,
    onSave: async (data) => {
      const { cutoffRange = defaultValues.cutoffRange, ...rest } = data;
      const [lowMediumCutoff, mediumHighCutoff] = cutoffRange;
      mutate({
        lowMediumCutoff,
        mediumHighCutoff,
        ...rest,
      });
    },
    mode: "onChange",
  });

  const tabs = [
    {
      label: "Low",
      children: (
        <LexicalController
          control={control}
          name="lowScoreText"
          elevation={0}
          sx={{
            border: (t) => `1px solid ${t.palette.divider}`,
          }}
        />
      ),
    },
    {
      label: "Medium",
      children: (
        <LexicalController
          control={control}
          name="mediumScoreText"
          elevation={0}
        />
      ),
    },
    {
      label: "High",
      children: (
        <LexicalController
          control={control}
          name="highScoreText"
          elevation={0}
        />
      ),
    },
  ];

  return (
    <Card sx={{ minHeight: 250 }}>
      <CardContent>
        <Typography
          sx={{
            mb: 8,
          }}
        >
          We use a 3-tier system to categorize the text that will be sent to the
          user by email based on their score. When a user scores a low score,
          based on the threshold you set, they will be shown the text for the
          low tier and so on. You can customize the thresholds for each tier
          below by moving the slider. The slider represents the percentage of
          the total score.
        </Typography>
        <Box display="flex" justifyContent="center">
          <SliderRangeController
            control={control}
            name="cutoffRange"
            step={10}
            min={0}
            max={100}
            sx={{
              width: "90%",
            }}
          />
        </Box>

        <Typography gutterBottom sx={{ mt: 8, mb: 4 }}>
          You can customize the text that will be shown to the user for each
          tier. The text can be written in markdown and you can use the toolbar
          above to help you format the text. For more information on markdown,
          please visit{" "}
          <Link
            href="https://www.markdownguide.org/basic-syntax/"
            target="_blank"
            rel="noreferrer"
          >
            this link
          </Link>
          .
        </Typography>
        <Tabs tabs={tabs} />
      </CardContent>
    </Card>
  );
};
