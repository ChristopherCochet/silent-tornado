"use client";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { QuestionOption } from "@/interfaces/QuestionOption";
import { moveQuestionOptionToIndex } from "@/services/questionOptions.client";
import {
  DragDropContext,
  DropResult,
  Droppable,
  OnDragEndResponder,
} from "@hello-pangea/dnd";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import EditQuestionOptionListItem from "./EditQuestionOptionListItem";

type EditQuestionOptionsListProps = {
  options: QuestionOption[];
  setOptions: (options: QuestionOption[]) => void;
};

const EditQuestionOptionsList = (props: EditQuestionOptionsListProps) => {
  const { options, setOptions } = props;

  const [_, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const router = useNavigation();

  const { mutate } = useMutation({
    mutationFn: async (data: DropResult) => {
      if (!data.destination) {
        return;
      }

      if (data.destination.index === data.source.index) {
        return;
      }
      await moveQuestionOptionToIndex(data.draggableId, data.destination.index);
    },
    onSuccess: () => {
      showSuccessSnackbar(`Option moved to position successfully`);
      startTransition(() => {
        router.refresh();
      });
    },
    onError: () => {
      showErrorSnackbar(`Failed to move option to position`);
    },
  });

  const reorderOptions = (
    list: QuestionOption[],
    startIndex: number,
    endIndex: number
  ) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);

    return result;
  };

  const onDragEnd: OnDragEndResponder = async (data) => {
    if (!data.destination) {
      return;
    }

    if (data.destination.index === data.source.index) {
      return;
    }

    // Reordering for optimistic response
    const newOptions = reorderOptions(
      options,
      data.source.index,
      data.destination.index
    );

    setOptions(newOptions);
    mutate(data);
  };

  return (
    <Stack>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="options">
          {(provided) => (
            <List {...provided.droppableProps} ref={provided.innerRef}>
              {options.map((option, index) => (
                <EditQuestionOptionListItem
                  key={option.id}
                  option={option}
                  index={index}
                />
              ))}
              {provided.placeholder}
            </List>
          )}
        </Droppable>
      </DragDropContext>
    </Stack>
  );
};

export default EditQuestionOptionsList;
