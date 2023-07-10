"use client";
import CardWithBackground from "@/app/(components)/CardWithBackground";
import { ConfirmationDialog } from "@/app/(components)/ConfirmationDialog";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Box from "@mui/material/Box";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import AddQuestionButton from "./question/AddQuestionButton";

type Props = {
  quiz: Quiz;
};

const QuizOverviewList = (props: Props) => {
  const { quiz } = props;
  const router = useNavigation();
  const handleClick = (questionId: string) => {
    router.push(`/dashboard/quiz/${quiz.id}/question/${questionId}`);
  };

  const handleClickDelete = (questionId: string) => {};

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <Stack spacing={1}>
      <CardWithBackground
        clickable
        onClick={() => router.push(`/dashboard/quiz/${quiz.id}/introduction`)}
        sx={{
          minHeight: 120,
        }}
      >
        <CardHeader title="Introduction" />
        <CardContent>{quiz.introduction}</CardContent>
      </CardWithBackground>
      {(quiz.questions || []).map((question, index) => {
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
                        router.push(
                          `/dashboard/quiz/${quiz.id}/question/${question.id}`
                        );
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
      })}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <AddQuestionButton quiz={quiz} />
      </Box>
    </Stack>
  );
};

export default QuizOverviewList;
