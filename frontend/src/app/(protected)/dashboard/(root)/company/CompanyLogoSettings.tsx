"use client";
import { ImagePicker } from "@/app/(components)/(image)/ImagePicker";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import {
  deleteCompanyLogo,
  uploadCompanyLogo,
} from "@/services/company.client";
import styled from "@emotion/styled";
import FormHelperText from "@mui/material/FormHelperText";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import { useCompanyContext } from "./CompanyContext";

const PREFIX = "CompanySettings";

const classes = {
  placeholder: `${PREFIX}-placeholder`,
};

const StyledDesktopImagePicker = styled(ImagePicker)(() => ({
  [`& .${classes.placeholder}`]: {
    ...config.image.sizes.logo,
  },
}));

type Props = {};

const CompanyLogoSettings = (props: Props) => {
  const { company } = useCompanyContext();

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();

  const aspectRatio =
    config.image.sizes.logo.width / config.image.sizes.logo.height;

  const { mutateAsync: uploadCompanyLogoMutate } = useMutation({
    mutationFn: async (data: FormData) => await uploadCompanyLogo(data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Company logo updated successfully");
      });
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
    },
  });

  const { mutateAsync: deleteCompanyLogoMutate } = useMutation({
    mutationFn: async () => await deleteCompanyLogo(),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Company logo deleted successfully");
      });
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
    },
  });
  return (
    <div>
      <StyledDesktopImagePicker
        imageUrl={company?.logoUrl}
        onPickImage={async (image, crop) => {
          const { unit, ...rest } = crop;

          const formData = new FormData();
          formData.append("crop", JSON.stringify(rest));
          formData.append("logo", image, "image.png");
          await uploadCompanyLogoMutate(formData);
        }}
        onDelete={async () => {
          await deleteCompanyLogoMutate();
        }}
        classes={{
          placeholder: classes.placeholder,
        }}
        aspectRatio={aspectRatio}
        style={{
          ...config.image.sizes.logo,
        }}
      />
      <FormHelperText
        sx={{
          marginX: "14px",
        }}
      >
        The logo of your company
      </FormHelperText>
    </div>
  );
};

export default CompanyLogoSettings;
