"use client";

import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { SelectController } from "@/app/(components)/(input)/SelectController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { QuestionOption } from "@/interfaces/QuestionOption";
import { updateQuestionOption } from "@/services/questionOptions.client";
import { Draggable } from "@hello-pangea/dnd";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import Box from "@mui/material/Box";
import ListItem from "@mui/material/ListItem";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import t from "../translations";
import DeleteQuestionOptionButton from "./DeleteQuestionOptionButton";

type Props = {
  option: QuestionOption;
  index: number;
};

const EditQuestionOptionListItem = (props: Props) => {
  const { option, index } = props;

  const [isPending, startTransition] = useTransition();
  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: (data: Partial<QuestionOption>) =>
      updateQuestionOption(option.id, data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.editAnswerOption.toast.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.editAnswerOption.toast.error);
    },
  });

  const isMutating = isLoading || isPending;
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const onSave = async (data: Partial<QuestionOption>) => {
    mutate(data);
  };

  const { control } = useAutosaveForm<Partial<QuestionOption>>({
    defaultValues: {
      ...option,
    },
    onSave,
    mode: "onChange",
  });

  return (
    <Draggable
      draggableId={option.id}
      index={index}
      isDragDisabled={isMutating}
    >
      {(provided) => (
        <ListItem
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          sx={{
            pl: 0,
            pr: 0,
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{
              width: "100%",
            }}
          >
            <DragIndicatorIcon fontSize="small" color="action" />

            <TextFieldController
              control={control}
              name="text"
              label={t.editAnswerOption.input.text.label}
              fullWidth
            />
            <SelectController
              control={control}
              name="score"
              label={t.editAnswerOption.input.score.label}
              type="number"
              sx={{
                minWidth: "100px",
                mr: 2,
              }}
            >
              {Array.from({ length: 6 }, (_, i) => (
                <MenuItem key={`option_${i}`} value={i}>
                  {i}
                </MenuItem>
              ))}
            </SelectController>
            <Box>
              <DeleteQuestionOptionButton option={option} />
            </Box>
          </Stack>
        </ListItem>
      )}
    </Draggable>
  );
};

export default EditQuestionOptionListItem;
