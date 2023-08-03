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
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState, useTransition } from "react";
import t from "./translations";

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

  const { mutate } = useMutation({
    mutationFn: async (data: Partial<Answer>) => {
      await updateAnswer(data);
    },
    onSuccess: (_, variables) => {
      setAnswer({ ...answer, questionOptionId: variables.questionOptionId });
      startTransition(() => router.refresh());
    },
    onError: () => {
      showErrorSnackbar(t.question.toast.error);
    },
  });

  const handleChange = async (questionOptionId: string) => {
    if (readOnly) return;
    mutate({
      id: (submission?.answers || []).find(
        (answer) => answer.questionId === question.id
      )?.id,
      submissionId: submission.id,
      questionId: question.id,
      questionOptionId,
    });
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
        {question?.text || t.question.text.placeholder}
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
                {option?.text || t.question.option.placeholder}
              </ListItemText>
              {readOnly && answer?.questionOptionId === option.id && (
                <ListItemSecondaryAction>
                  {option?.score || 0} {t.question.option.points}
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
