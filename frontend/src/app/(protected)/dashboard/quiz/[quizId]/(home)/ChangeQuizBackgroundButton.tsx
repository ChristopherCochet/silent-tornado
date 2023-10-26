"use client";

import { ImageCropDialog } from "@/app/(components)/(image)/ImageCropDialog";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { uploadQuizBackground } from "@/services/quiz.client";
import { AddAPhoto } from "@mui/icons-material";
import LoadingButton, { LoadingButtonProps } from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import { useMutation } from "@tanstack/react-query";
import { useState, useTransition } from "react";
import { Crop } from "react-image-crop";
import { useQuizContext } from "../QuizContext";
import t from "./translations";

type Props = LoadingButtonProps & {};

const ChangeQuizBackgroundButton = (props: Props) => {
  const { quiz } = useQuizContext();

  const aspectRatio =
    config.image.sizes.thumbnail.width / config.image.sizes.thumbnail.height;
  const [image, setImage] = useState<Blob | undefined>(undefined);
  const [imageCropDialogOpen, setImageCropDialogOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useNavigation();
  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const { mutate, isPending: isLoading } = useMutation({
    mutationFn: async (formData: FormData) =>
      await uploadQuizBackground(quiz.id, formData),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.changeQuizBackground.toast.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.changeQuizBackground.toast.error);
    },
    onSettled: () => {
      setImage(undefined);
    },
  });

  const isMutating = isLoading || isPending;

  const handleChangeImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files || [];

    if (props.disabled || files?.length <= 0) {
      return; // no files were selected or the picker is disabled
    }
    // store the image
    setImage(event.target.files?.[0]);
    // open the image cropping dialog
    setImageCropDialogOpen(true);
  };

  const handleCancelChangeImage = () => {
    setImageCropDialogOpen(false);
    setImage(undefined);
  };

  const handlePickImage = async (crop: Crop) => {
    setImageCropDialogOpen(false);
    if (!image) {
      showErrorSnackbar(t.changeQuizBackground.toast.error);
      return;
    }

    const formData = new FormData();
    const { unit, ...rest } = crop;
    formData.append("crop", JSON.stringify(rest));
    formData.append("background_image", image, "image.png");
    mutate(formData);
  };

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        display: "block",
      }}
    >
      <div>
        <input
          accept="image/*"
          id="contained-button-file"
          multiple
          type="file"
          style={{ display: "none" }}
          onChange={handleChangeImage}
        />
        <label htmlFor="contained-button-file">
          <LoadingButton
            variant="outlined"
            component="span"
            startIcon={<AddAPhoto />}
            loading={isMutating}
            color="inherit"
          >
            {quiz?.backgroundImageUrl
              ? t.changeQuizBackground.title
              : t.addQuizBackground.title}
          </LoadingButton>
        </label>
      </div>
      {/* image crop dialog */}
      <ImageCropDialog
        open={imageCropDialogOpen}
        onClose={handlePickImage}
        onCancel={handleCancelChangeImage}
        image={image}
        circular={false}
        aspect={aspectRatio}
      />
    </Box>
  );
};

export default ChangeQuizBackgroundButton;
