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
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { useState, useTransition } from "react";
import QuestionNavigator from "./QuestionNavigator";

type Props = {
  quiz: Quiz;
  activeStep: number;
  setActiveStep: (step: number) => void;
  totalSteps: number;
};

const QuizIntroductionCard = (props: Props) => {
  const { quiz, activeStep = 0, setActiveStep, totalSteps } = props;
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const isMutating = isLoading || isPending;

  const defaultValues = {
    ...quiz,
    // If there is no company logo, default to false
    showCompanyLogo: quiz.companyLogoUrl ? quiz.showCompanyLogo : false,
  };

  const onSave = async (data: Partial<Quiz>) => {
    try {
      setIsLoading(true);
      await updateQuiz(quiz.id, data);
      setIsLoading(false);
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Quiz updated successfully");
      });
    } catch (error) {
      showErrorSnackbar("Failed to update quiz");
    }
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
                borderRadius: "50%",
                overflow: "hidden",
                alignSelf: "center",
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
          <Typography>
            This is the introduction page. You can fill in an introduction of
            the quiz here. This will be displayed to the user before they start
            the quiz.
          </Typography>

          <TextFieldController
            control={control}
            name="introduction"
            label="Introduction"
            multiline
            minRows={4}
            fullWidth
            disabled={isMutating}
          />
          <Box>
            <SwitchController
              control={control}
              name="showCompanyLogo"
              label="Show company logo"
              disabled={!quiz.companyLogoUrl || isMutating}
            />
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default QuizIntroductionCard;
