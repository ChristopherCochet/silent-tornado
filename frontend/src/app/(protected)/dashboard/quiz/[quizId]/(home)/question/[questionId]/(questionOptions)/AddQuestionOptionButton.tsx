"use client";

import { useNavigation } from "@/hooks/navigation";
import { useToast } from "@/hooks/toast";
import { Question } from "@/interfaces/Question";
import { addQuestionOption } from "@/services/questionOptions.client";
import Add from "@mui/icons-material/Add";
import LoadingButton from "@mui/lab/LoadingButton";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import t from "../translations";

type Props = {
  question: Question;
};

const AddQuestionOptionButton = (props: Props) => {
  const { question } = props;

  const [isPending, startTransition] = useTransition();

  const { showSuccessToast, showErrorToast } = useToast();

  const { mutateAsync, isPending: isLoading } = useMutation({
    mutationFn: async () => await addQuestionOption(question?.id),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessToast(t.addAnswerOption.toast.success);
      });
    },
    onError: () => {
      showErrorToast(t.addAnswerOption.toast.error);
    },
  });

  const isMutating = isLoading || isPending;

  const router = useNavigation();

  const handleClick = async () => {
    await mutateAsync();
  };

  return (
    <div>
      <LoadingButton
        startIcon={<Add />}
        onClick={handleClick}
        disabled={isMutating}
        loading={isMutating}
        variant="outlined"
      >
        {t.addAnswerOption.title}
      </LoadingButton>
    </div>
  );
};

export default AddQuestionOptionButton;
