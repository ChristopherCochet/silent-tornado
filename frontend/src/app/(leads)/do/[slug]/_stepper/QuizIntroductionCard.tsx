"use client";

import { config } from "@/config";
import useStepper from "@/hooks/useStepper";
import { Quiz } from "@/interfaces/Quiz";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import t from "../translations";

type Props = {
  quiz: Quiz;
};

const QuizIntroductionCard = (props: Props) => {
  const { quiz } = props;

  const { setStep } = useStepper();

  return (
    <Card
      sx={(theme) => ({
        [theme.breakpoints.up("sm")]: {
          width: "70%",
        },
        width: "95%",
      })}
    >
      <CardHeader title={quiz.title} />
      <CardContent>
        <Stack spacing={2} alignItems="center">
          {!!quiz?.companyLogoUrl && quiz?.showCompanyLogo && (
            <Box
              sx={{
                ...config.image.sizes.logo,
                position: "relative",
                borderRadius: (theme) => `${theme.shape.borderRadius}px`,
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
                setStep(1);
              }}
              variant="contained"
            >
              {t.stepper.quizIntroductionCard.button}
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default QuizIntroductionCard;
