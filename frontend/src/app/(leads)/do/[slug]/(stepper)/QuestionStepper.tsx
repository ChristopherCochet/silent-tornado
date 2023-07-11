"use client";

import QuestionPreview from "@/app/(components)/(question)/QuestionPreview";
import StepperCard from "@/app/(components)/(stepper)/StepperCard";
import StepperNextButton from "@/app/(components)/(stepper)/StepperNextButton";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { useEffect, useState } from "react";
import SubmitQuizCard from "./SubmitQuizCard";

type Props = {
  quiz: Quiz;
  submission: Submission;
};

const QuestionStepper = (props: Props) => {
  const { quiz, submission } = props;
  const { questions = [] } = quiz;

  const [activeStep, setActiveStep] = useState(0);
  const router = useNavigation();
  const searchParams = router.searchParams;

  const handleStepChange = (step: number) => {
    setActiveStep(step);
    let url = router.pathName;
    if (step !== 0) url += "?step=" + step;
    router.replace(url);
  };

  useEffect(() => {
    const step = parseInt(searchParams.get("step") || "0");
    setActiveStep(step);
  }, [searchParams]);

  const totalSteps = questions.length + 1;

  return (
    <>
      {activeStep === 0 && (
        <Card
          sx={(theme) => ({
            [theme.breakpoints.up("sm")]: {
              width: "70%",
            },
            width: "100%",
          })}
        >
          <CardHeader title={quiz.title} />
          <CardContent>
            <Stack spacing={2} alignItems="center">
              {!!quiz?.companyLogoUrl && (
                <Box
                  sx={{
                    ...config.image.sizes.logo,
                    position: "relative",
                    borderRadius: "50%",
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

              <Typography>{quiz?.introduction}</Typography>
              <Box>
                <Button
                  size="large"
                  onClick={() => {
                    handleStepChange(activeStep + 1);
                  }}
                  variant="contained"
                >
                  Take Quiz!
                </Button>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      )}

      {activeStep > 0 && activeStep < totalSteps && (
        <StepperCard
          title={`Question ${activeStep}`}
          activeStep={activeStep}
          setActiveStep={handleStepChange}
          totalSteps={totalSteps}
          rightAction={
            <StepperNextButton
              activeStep={activeStep}
              setActiveStep={handleStepChange}
              totalSteps={totalSteps}
              disabled={
                !(submission.answers || []).find(
                  (answer) => answer.questionId === questions[activeStep - 1].id
                )
              }
            />
          }
          cardProps={{
            sx(theme) {
              return {
                [theme.breakpoints.up("sm")]: {
                  width: "70%",
                },
                width: "100%",
              };
            },
          }}
        >
          <QuestionPreview
            question={questions[activeStep - 1]}
            submission={submission}
          />
        </StepperCard>
      )}

      {activeStep === totalSteps && (
        <SubmitQuizCard
          submission={submission}
          activeStep={activeStep}
          setActiveStep={handleStepChange}
          totalSteps={totalSteps}
          handleStepChange={handleStepChange}
        />
      )}
    </>
  );
};

export default QuestionStepper;
