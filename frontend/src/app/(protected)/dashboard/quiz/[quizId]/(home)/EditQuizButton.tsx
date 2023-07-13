"use client";

import { ImagePicker } from "@/app/(components)/(image)/ImagePicker";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import { updateQuiz } from "@/services/quiz.client";
import styled from "@emotion/styled";
import Edit from "@mui/icons-material/Edit";
import LoadingButton from "@mui/lab/LoadingButton";
import Button, { ButtonProps } from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

const PREFIX = "QuizSettings";

const classes = {
  placeholder: `${PREFIX}-placeholder`,
};

const StyledDesktopImagePicker = styled(ImagePicker)(() => ({
  [`& .${classes.placeholder}`]: {
    ...config.image.sizes.thumbnail,
  },
}));

type Props = Omit<ButtonProps, "onClick" | "startIcon"> & {
  quiz: Quiz;
};

const EditQuizButton = (props: Props) => {
  const { quiz, ...rest } = props;

  const [editQuizDialogOpen, setEditQuizDialogOpen] = useState(false);

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const defaultValues = {
    ...quiz,
  };

  const onSubmit = async (data: Partial<Quiz>) => {
    try {
      await updateQuiz(quiz.id, data);
      showSuccessSnackbar("Quiz updated successfully");
      startTransition(() => {
        router.refresh();
      });
    } catch (error) {
      showErrorSnackbar("Failed to update quiz");
    }
  };

  const {
    control,
    reset,
    handleSubmit,
    formState: { isValid, isDirty },
  } = useForm({
    defaultValues,

    mode: "onChange",
  });

  const onEnter = () => {
    // unfortunately, the timeout is needed due to a limitation of
    // react-hook-form and MUI dialogs
    setTimeout(() => {
      reset(defaultValues);
    }, 100);
  };

  return (
    <>
      <Button
        variant="outlined"
        size="small"
        color="secondary"
        onClick={() => setEditQuizDialogOpen(true)}
        startIcon={<Edit />}
        {...rest}
      >
        Edit
      </Button>
      <Dialog
        open={editQuizDialogOpen}
        onClose={() => setEditQuizDialogOpen(false)}
        TransitionProps={{ onEnter }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Edit Quiz</DialogTitle>
        <DialogContent>
          <DialogContentText>
            You can edit the title and background image of your quiz here.
          </DialogContentText>
          <form onSubmit={handleSubmit(onSubmit)} id="edit-quiz-form">
            <TextFieldController
              control={control}
              name="title"
              label="Title"
              required
              helperText="This is the title of your quiz"
              sx={{
                mt: 1,
              }}
              fullWidth
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={() => setEditQuizDialogOpen(false)}>
            Cancel
          </Button>
          <LoadingButton
            type="submit"
            onClick={() => setEditQuizDialogOpen(false)}
            form={"edit-quiz-form"}
            disabled={!isValid || !isDirty || isPending}
          >
            Submit
          </LoadingButton>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default EditQuizButton;
