"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SwitchController } from "@/app/(components)/(input)/SwitchController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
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
import { useState, useTransition } from "react";
import QuestionNavigator from "../question/QuestionNavigator";
import QuizCompanyLogoContainer from "../question/QuizCompanyLogoContainer";

type Props = {
  quiz: Quiz;
  companyLogo: string;
  activeStep: number;
  setActiveStep: (step: number) => void;
  totalSteps: number;
};

const EditQuizIntroductionCard = (props: Props) => {
  const {
    quiz,
    activeStep = 0,
    setActiveStep,
    totalSteps,
    companyLogo,
  } = props;
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const isMutating = isLoading || isPending;

  const defaultValues = {
    ...quiz,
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
          quiz={quiz}
          activeStep={activeStep}
          setActiveStep={setActiveStep}
          totalSteps={totalSteps}
        />
      </CardActions>
      <CardContent>
        <Stack spacing={2}>
          <Typography>
            This is the introduction page. You can fill in an introduction of
            the quiz here. This will be displayed to the user before they start
            the quiz.
          </Typography>
          {companyLogo && (
            <>
              <QuizCompanyLogoContainer
                isLoading={isMutating}
                companyLogo={companyLogo}
                showCompanyLogo={quiz?.showCompanyLogo}
              />
              <Box sx={{ alignSelf: "center" }}>
                <SwitchController
                  control={control}
                  name="showCompanyLogo"
                  label="Show company logo"
                />
              </Box>
            </>
          )}

          <TextFieldController
            control={control}
            name="introduction"
            label="Introduction"
            multiline
            minRows={4}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default EditQuizIntroductionCard;
