"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Question } from "@/interfaces/Question";
import { QuestionOption } from "@/interfaces/QuestionOption";
import { updateQuestion } from "@/services/question.client";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import { useLayoutEffect, useState, useTransition } from "react";
import QuestionNavigator from "../../QuestionNavigator";
import AddQuestionOptionButton from "./(questionOptions)/AddQuestionOptionButton";
import EditQuestionOptionsList from "./(questionOptions)/EditQuestionOptionsList";
import t from "./translations";

type Props = {
  question: Question;
  activeStep: number;
  setActiveStep: (step: number) => void;
  totalSteps: number;
};

const EditQuestionCard = (props: Props) => {
  const { question, activeStep, setActiveStep, totalSteps } = props;
  const [options, setOptions] = useState<QuestionOption[]>(
    question?.options || []
  );

  const router = useNavigation();
  const [_, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate } = useMutation({
    mutationFn: async (data: Partial<Question>) =>
      await updateQuestion(question?.id, data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.editQuestion.toast.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.editQuestion.toast.error);
    },
  });

  const defaultValues = {
    ...question,
  };

  const onSave = async (data: Partial<Question>) => {
    mutate(data);
  };

  const { control, reset } = useAutosaveForm({
    defaultValues,
    onSave,
    mode: "onChange",
  });

  useLayoutEffect(() => {
    reset(defaultValues);
    setOptions(question?.options || []);
  }, [question?.id, question?.options]);

  return (
    <Card>
      <CardActions>
        <QuestionNavigator
          activeStep={activeStep}
          setActiveStep={setActiveStep}
          totalSteps={totalSteps}
        />
      </CardActions>
      <CardContent sx={{ px: 4 }}>
        <Stack spacing={1} width="100%">
          <TextFieldController
            control={control}
            name="text"
            label={t.editQuestion.input.text.label}
            multiline
            minRows={3}
          />

          <EditQuestionOptionsList options={options} setOptions={setOptions} />
          <AddQuestionOptionButton question={question} />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default EditQuestionCard;
