import { CircledNumberIcon } from "@/app/(components)/CircledNumberIcon";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Question } from "@/interfaces/Question";
import { deleteQuestion } from "@/services/question.client";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemSecondaryAction from "@mui/material/ListItemSecondaryAction";
import ListItemText from "@mui/material/ListItemText";
import { useMutation } from "@tanstack/react-query";
import { useState, useTransition } from "react";
import t from "./translations";

type Props = {
  question: Question;
  index: number;
  urlPrefix: string;
};

const QuestionsListItem = (props: Props) => {
  const { question, index, urlPrefix } = props;

  const router = useNavigation();
  const [hovered, setHovered] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async () => await deleteQuestion(question.id),
    onSuccess: () => {
      showSuccessSnackbar("Question deleted successfully");
      router.push(urlPrefix);
      startTransition(() => {
        router.refresh();
      });
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
    },
    onSettled: () => {
      setOpenDeleteDialog(false);
    },
  });

  const isMutating = isLoading || isPending;

  const isSelected = router.pathName === urlPrefix + `/question/${question.id}`;

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  const handleContinueDelete = async () => {
    mutate();
  };

  const handleCancelDelete = () => {
    setOpenDeleteDialog(false);
  };

  return (
    <ListItemButton
      sx={{ pl: 4 }}
      onClick={() => router.push(urlPrefix + `/question/${question.id}`)}
      selected={isSelected}
      autoFocus={isSelected}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <ListItemIcon>
        <CircledNumberIcon
          index={index + 1}
          color={isSelected ? "primary" : "disabled"}
        />
      </ListItemIcon>
      <ListItemText primary={`${t.sidebar.question} ${index + 1}`} />
      <ListItemSecondaryAction>
        <IconButton
          sx={{
            visibility: hovered ? "visible" : "hidden",
          }}
          size="small"
          onClick={(event) => {
            event.stopPropagation();
            setOpenDeleteDialog(true);
          }}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
        <ConfirmationDialog
          open={openDeleteDialog}
          title={`Delete Question ${index + 1}`}
          message="Are you sure you want to delete this question?"
          onContinue={handleContinueDelete}
          onCancel={handleCancelDelete}
          waiting={isMutating}
          careful
        />
      </ListItemSecondaryAction>
    </ListItemButton>
  );
};

export default QuestionsListItem;
