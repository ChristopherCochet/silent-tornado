"use client";

import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Answer } from "@/interfaces/Answer";
import { Question } from "@/interfaces/Question";
import { Submission } from "@/interfaces/Submission";
import { updateAnswer } from "@/services/answer.client";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemSecondaryAction from "@mui/material/ListItemSecondaryAction";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useEffect, useState, useTransition } from "react";

type Props = {
  question: Question;
  submission: Submission;
  readOnly?: boolean;
};

const QuestionPreview = (props: Props) => {
  const { question, submission, readOnly } = props;

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();

  const [answer, setAnswer] = useState<Partial<Answer | undefined>>(
    (submission?.answers || []).find(
      (answer) => answer.questionId === question.id
    )
  );

  const { showErrorSnackbar } = useSnackbar();

  const handleChange = async (questionOptionId: string) => {
    if (readOnly) return;
    try {
      await updateAnswer({
        id: (submission?.answers || []).find(
          (answer) => answer.questionId === question.id
        )?.id,
        submissionId: submission.id,
        questionId: question.id,
        questionOptionId,
      });
      setAnswer({ ...answer, questionOptionId });
      startTransition(() => router.refresh());
    } catch (error) {
      showErrorSnackbar("Failed to update answer");
    }
  };

  useEffect(() => {
    setAnswer(
      (submission?.answers || []).find(
        (answer) => answer.questionId === question.id
      )
    );
  }, [question.id]);

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle1">
        {question?.text || "Question text placeholder"}
      </Typography>
      <List>
        {(question?.options || []).map((option) => {
          return (
            <ListItemButton
              key={option.id}
              sx={{
                display: "flex",
                justifyContent: "center",
                border: (theme) => `1px solid ${theme.palette.divider}`,
                borderRadius: (theme) => `${theme.shape.borderRadius}px`,
                mb: 1,
                ...(!!answer?.questionOptionId && {
                  "&:hover": {
                    bgcolor: (theme) =>
                      option.id === answer?.questionOptionId
                        ? theme.palette.primary.main
                        : theme.palette.action.hover,
                  },
                }),
                ...(readOnly && {
                  "&:hover": {
                    bgcolor: (theme) =>
                      option.id === answer?.questionOptionId
                        ? theme.palette.primary.main
                        : "transparent",
                    cursor: "default",
                  },
                }),
                ...(option.id === answer?.questionOptionId && {
                  bgcolor: (theme) => theme.palette.primary.main,
                  color: (theme) => theme.palette.primary.contrastText,
                }),
              }}
              onClick={async () => await handleChange(option.id)}
              disableRipple={readOnly || isPending}
            >
              <ListItemText
                sx={{
                  textAlign: "center",
                }}
              >
                {option?.text || "Placeholder"}
              </ListItemText>
              {readOnly && answer?.questionOptionId === option.id && (
                <ListItemSecondaryAction>
                  {option?.score || 0} points
                </ListItemSecondaryAction>
              )}
            </ListItemButton>
          );
        })}
      </List>
    </Stack>
  );
};

export default QuestionPreview;
