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
import t from "./translations";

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
        showSuccessSnackbar(t.introduction.toast.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.introduction.toast.error);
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
                label={t.introduction.input.showCompanyLogo.label}
                disabled={!quiz.companyLogoUrl}
              />
            ) : (
              <Typography variant="body2" color="text.secondary">
                {t.introduction.input.showCompanyLogo.noLogoTextHead}{" "}
                <Link
                  href="/dashboard/company"
                  underline="hover"
                  component={NextLink}
                >
                  {t.introduction.input.showCompanyLogo.noLogoTextTail}
                </Link>
              </Typography>
            )}
          </Box>

          <TextFieldController
            control={control}
            name="introduction"
            label={t.introduction.input.text.label}
            multiline
            minRows={4}
            fullWidth
            helperText={t.introduction.input.text.helperText}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default QuizIntroductionCard;
