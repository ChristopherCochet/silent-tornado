"use client";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import {
  deleteCompanyLogo,
  uploadCompanyLogo,
} from "@/services/company.client";
import FormHelperText from "@mui/material/FormHelperText";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import { useCompanyContext } from "./CompanyContext";
import t from "./translations";

import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import dynamic from "next/dynamic";
import Image from "next/image";

const ImagePicker = dynamic(
  () =>
    import("@/app/(components)/(image)/ImagePicker").then(
      (mod) => mod.ImagePicker
    ),
  {
    loading: () => (
      <Skeleton
        variant="rounded"
        height={config.image.sizes.logo.height}
        width={config.image.sizes.logo.width}
      />
    ),
  }
);

const CompanyLogoSettings = () => {
  const { company, readOnly } = useCompanyContext();

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const [_, startTransition] = useTransition();
  const router = useNavigation();

  const width = config.image.sizes.logo.width;
  const height = config.image.sizes.logo.height;

  const aspectRatio = width / height;

  const { mutateAsync: uploadCompanyLogoMutate } = useMutation({
    mutationFn: async (data: FormData) => await uploadCompanyLogo(data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.logoSettings.toast.update.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.logoSettings.toast.update.error);
    },
  });

  const { mutateAsync: deleteCompanyLogoMutate } = useMutation({
    mutationFn: async () => await deleteCompanyLogo(),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.logoSettings.toast.delete.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.logoSettings.toast.delete.error);
    },
  });
  return (
    <div>
      {readOnly ? (
        company.logoUrl ? (
          <Box
            sx={{
              ...config.image.sizes.logo,
              position: "relative",
              borderRadius: (theme) => `${theme.shape.borderRadius}px`,
              overflow: "hidden",
            }}
          >
            <Image
              src={company?.logoUrl}
              alt="Company logo"
              fill
              style={{
                objectFit: "cover",
              }}
            />
          </Box>
        ) : null
      ) : (
        <>
          <ImagePicker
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
            aspectRatio={aspectRatio}
            size={{
              width,
              height,
            }}
            disabled={readOnly}
          />
          <FormHelperText
            sx={{
              marginX: "14px",
            }}
          >
            {t.logoSettings.input.helperText}
          </FormHelperText>
        </>
      )}
    </div>
  );
};

export default CompanyLogoSettings;
