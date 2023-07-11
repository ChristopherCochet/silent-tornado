"use client";
import CardWithBackground from "@/app/(components)/CardWithBackground";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { Question } from "@/interfaces/Question";
import { deleteQuestion } from "@/services/question.client";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState, useTransition } from "react";
type Props = {
  question: Question;
  index: number;
};

const QuizOverviewCard = (props: Props) => {
  const { question, index } = props;
  const router = useNavigation();
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(false);

  const isMutating = isPending || isLoading;
  const handleClick = (questionId: string) => {
    router.push(`${router.pathName}/question/${questionId}`);
  };

  const handleClickDelete = async (questionId: string) => {
    setIsLoading(true);
    await deleteQuestion(questionId);
    setIsLoading(false);
    setDeleteDialogOpen(false);
    startTransition(() => {
      router.refresh();
    });
  };

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  return (
    <CardWithBackground
      key={question.id}
      clickable
      index={index + 1}
      onClick={() => handleClick(question.id)}
      sx={{
        minHeight: 150,
      }}
    >
      <CardHeader
        title={`Question ${index + 1}`}
        action={
          <>
            <IconButton
              onClick={(event) => {
                event.stopPropagation();
                setAnchorEl(event.currentTarget);
              }}
              size="small"
            >
              <MoreVertIcon />
            </IconButton>
            <Menu
              id="question-menu"
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={(event: Event) => {
                setAnchorEl(null);
                event.stopPropagation();
              }}
            >
              <MenuItem
                onClick={(event) => {
                  event.stopPropagation();
                  handleClick(question.id);
                  setAnchorEl(null);
                }}
              >
                <ListItemIcon>
                  <EditIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText> Edit</ListItemText>
              </MenuItem>
              <MenuItem
                onClick={(event) => {
                  event.stopPropagation();
                  setDeleteDialogOpen(true);
                  setAnchorEl(null);
                }}
              >
                <ListItemIcon>
                  <DeleteIcon color="error" fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  sx={{
                    color: "error.main",
                  }}
                >
                  Delete
                </ListItemText>
              </MenuItem>
            </Menu>
            <ConfirmationDialog
              open={deleteDialogOpen}
              onCancel={() => {
                setAnchorEl(null);
                setDeleteDialogOpen(false);
              }}
              onContinue={() => handleClickDelete(question.id)}
              title="Delete question"
              message="Are you sure you want to delete this question?"
              careful
              waiting={isMutating}
              onClick={(event) => {
                event.stopPropagation();
              }}
            />
          </>
        }
      />
      <CardContent>{question.text}</CardContent>
    </CardWithBackground>
  );
};

export default QuizOverviewCard;
