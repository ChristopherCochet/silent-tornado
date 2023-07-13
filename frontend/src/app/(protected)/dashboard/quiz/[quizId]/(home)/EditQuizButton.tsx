"use client";

import { ImagePicker } from "@/app/(components)/(image)/ImagePicker";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Quiz } from "@/interfaces/Quiz";
import {
  deleteQuizBackground,
  updateQuiz,
  uploadQuizBackground,
} from "@/services/quiz.client";
import styled from "@emotion/styled";
import Edit from "@mui/icons-material/Edit";
import LoadingButton from "@mui/lab/LoadingButton";
import Button, { ButtonProps } from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import FormHelperText from "@mui/material/FormHelperText";
import Stack from "@mui/material/Stack";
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

  const aspectRatio =
    config.image.sizes.thumbnail.width / config.image.sizes.thumbnail.height;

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
            <Stack spacing={1}>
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

              <div>
                <StyledDesktopImagePicker
                  imageUrl={quiz?.backgroundImageUrl}
                  placeholderText={"Upload background image"}
                  onPickImage={async (image, crop) => {
                    const formData = new FormData();
                    const { unit, ...rest } = crop;
                    formData.append("crop", JSON.stringify(rest));
                    formData.append("background_image", image, "image.png");
                    await uploadQuizBackground(quiz.id, formData);
                    startTransition(() => {
                      router.refresh();
                    });
                  }}
                  onDelete={async () => {
                    await deleteQuizBackground(quiz.id);
                    startTransition(() => {
                      router.refresh();
                    });
                  }}
                  classes={{
                    placeholder: classes.placeholder,
                  }}
                  aspectRatio={aspectRatio}
                  style={{
                    ...config.image.sizes.thumbnail,
                  }}
                />
                <FormHelperText
                  sx={{
                    marginX: "14px",
                  }}
                >
                  This is the background image of your quiz.
                </FormHelperText>
              </div>
            </Stack>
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
