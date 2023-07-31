"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SwitchController } from "@/app/(components)/(input)/SwitchController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import { updateQuiz } from "@/services/quiz.client";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import NextLink from "next/link";
import { useTransition } from "react";
import QuestionNavigator from "./QuestionNavigator";

type Props = {
  quiz: Quiz;
  activeStep: number;
  setActiveStep: (step: number) => void;
  totalSteps: number;
};

const QuizIntroductionCard = (props: Props) => {
  const { quiz, activeStep = 0, setActiveStep, totalSteps } = props;
  const [_, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate } = useMutation({
    mutationFn: async (data: Partial<Quiz>) => await updateQuiz(quiz.id, data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Quiz updated successfully");
      });
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
    },
  });

  const defaultValues = {
    ...quiz,
    // If there is no company logo, default to false
    showCompanyLogo: quiz.companyLogoUrl ? quiz.showCompanyLogo : false,
  };

  const onSave = async (data: Partial<Quiz>) => {
    mutate(data);
  };

  const { control } = useAutosaveForm({
    defaultValues,
    onSave,
    mode: "onChange",
  });

  return (
    <Card>
      <CardActions>
        <QuestionNavigator
          activeStep={activeStep}
          setActiveStep={setActiveStep}
          totalSteps={totalSteps}
        />
      </CardActions>
      <CardContent>
        <Stack spacing={2}>
          {!!quiz?.companyLogoUrl && quiz?.showCompanyLogo && (
            <Box
              sx={{
                ...config.image.sizes.logo,
                position: "relative",
                borderRadius: (theme) => `${theme.shape.borderRadius}px`,
                alignSelf: "center",
                overflow: "hidden",
              }}
            >
              <Image
                src={quiz?.companyLogoUrl!}
                alt="Company logo"
                fill
                style={{
                  objectFit: "cover",
                }}
              />
            </Box>
          )}

          <Box
            sx={{
              alignSelf: "center",
            }}
          >
            {quiz?.companyLogoUrl ? (
              <SwitchController
                control={control}
                name="showCompanyLogo"
                label="Show company logo"
                disabled={!quiz.companyLogoUrl}
              />
            ) : (
              <Typography variant="body2" color="text.secondary">
                Show your company logo here? Upload it in the{" "}
                <Link
                  href="/dashboard/company"
                  underline="hover"
                  component={NextLink}
                >
                  settings.
                </Link>
              </Typography>
            )}
          </Box>

          <TextFieldController
            control={control}
            name="introduction"
            label="Introduction"
            multiline
            minRows={4}
            fullWidth
            helperText="This text will be shown to the user before the quiz starts"
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default QuizIntroductionCard;
