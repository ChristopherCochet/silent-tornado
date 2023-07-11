"use client";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { QuestionOption } from "@/interfaces/QuestionOption";
import { moveQuestionOptionToIndex } from "@/services/questionOptions.client";
import {
  DragDropContext,
  Droppable,
  OnDragEndResponder,
} from "@hello-pangea/dnd";
import List from "@mui/material/List";
import { useTransition } from "react";
import EditQuestionOptionListItem from "./EditQuestionOptionListItem";

type EditQuestionOptionsListProps = {
  options: QuestionOption[];
  setOptions: (options: QuestionOption[]) => void;
};

const EditQuestionOptionsList = (props: EditQuestionOptionsListProps) => {
  const { options, setOptions } = props;

  const [isPending, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const router = useNavigation();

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

  const onDragEnd: OnDragEndResponder = async (result) => {
    if (!result.destination) {
      return;
    }

    if (result.destination.index === result.source.index) {
      return;
    }

    // Reordering for optimistic response
    const newOptions = reorderOptions(
      options,
      result.source.index,
      result.destination.index
    );

    setOptions(newOptions);

    try {
      await moveQuestionOptionToIndex(
        result.draggableId,
        result.destination.index
      );
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(`Option moved to position successfully`);
      });
    } catch (error) {
      showErrorSnackbar(`Failed to move option to position`);
    }
  };

  return (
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
  );
};

export default EditQuestionOptionsList;
