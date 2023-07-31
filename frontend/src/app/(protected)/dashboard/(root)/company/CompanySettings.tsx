"use client";
import { ImagePicker } from "@/app/(components)/(image)/ImagePicker";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { NumberFieldController } from "@/app/(components)/(input)/NumberFieldController";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { PageHeading } from "@/app/(components)/PageHeading";
import { config } from "@/config";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Company } from "@/interfaces/Company";
import {
  deleteCompanyLogo,
  updateCompany,
  uploadCompanyLogo,
} from "@/services/company.client";
import styled from "@emotion/styled";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import FormHelperText from "@mui/material/FormHelperText";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";

const PREFIX = "CompanySettings";

const classes = {
  placeholder: `${PREFIX}-placeholder`,
};

const StyledDesktopImagePicker = styled(ImagePicker)(() => ({
  [`& .${classes.placeholder}`]: {
    ...config.image.sizes.logo,
  },
}));

type Props = {
  company: Company;
};

const CompanySettings = (props: Props) => {
  const { company } = props;

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();

  const [isPending, startTransition] = useTransition();
  const router = useNavigation();

  const aspectRatio =
    config.image.sizes.logo.width / config.image.sizes.logo.height;

  const { mutate: updateCompanyMutate } = useMutation({
    mutationFn: async (data: Partial<Company>) => await updateCompany(data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar("Company updated successfully");
      });
    },
    onError: () => {
      showErrorSnackbar("Something went wrong, please try again later");
    },
  });
  const { mutate: uploadCompanyLogoMutate } = useMutation({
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

  const { mutate: deleteCompanyLogoMutate } = useMutation({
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

  const defaultValues = {
    ...company,
  };

  const onSave = (data: Partial<Company>) => updateCompanyMutate(data);

  const { control } = useAutosaveForm({
    defaultValues,
    onSave,
    mode: "onChange",
  });

  return (
    <Stack spacing={1}>
      <PageHeading
        title="Company settings"
        description="Update your company details here."
      />
      <Box>
        <Button
          startIcon={<ChevronLeft />}
          color="inherit"
          onClick={() => router.push("/dashboard")}
        >
          Home
        </Button>
      </Box>
      <Card>
        <CardHeader title="Company details" />
        <CardContent>
          <Stack spacing={2}>
            <TextFieldController
              control={control}
              name="name"
              label="Company name"
              required
              helperText="The name of your company"
            />
            <TextFieldController
              control={control}
              name="website"
              label="Company website"
              helperText="The website of your company"
              controllerProps={{
                rules: {
                  validate: {
                    url: (value) => {
                      if (value === "") {
                        return true;
                      }

                      if (
                        value &&
                        !value?.startsWith("http://") &&
                        !value?.startsWith("https://")
                      ) {
                        return "Url should start with http:// or https://";
                      }
                      const urlRegex = new RegExp(
                        /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/
                      );

                      if (value && !urlRegex.test(value)) {
                        return "Invalid url";
                      }

                      return true;
                    },
                  },
                },
              }}
            />

            {company.quizzesCap === 0 && (
              <Alert severity="warning" variant="outlined">
                You have reached your limit of quizzes. Please delete some
                quizzes to create more.
              </Alert>
            )}
            <NumberFieldController
              control={control}
              name="quizzesCap"
              label="Quiz cap"
              helperText="Number of quizzes left to create"
              disabled
              InputLabelProps={{
                disabled: false,
              }}
              FormHelperTextProps={{
                disabled: false,
              }}
            />
            {company.submissionsCap === 0 && (
              <Alert severity="warning" variant="outlined">
                You have reached your limit of submissions for this month. You
                can either wait for the next month or delete some submissions so
                that your leads can submit more.
              </Alert>
            )}
            <NumberFieldController
              control={control}
              name="submissionsCap"
              label="Submission cap"
              helperText="Number of submissions left for this month"
              disabled
              InputLabelProps={{
                disabled: false,
              }}
              FormHelperTextProps={{
                disabled: false,
              }}
            />

            <div>
              <StyledDesktopImagePicker
                imageUrl={company?.logoUrl}
                onPickImage={async (image, crop) => {
                  const { unit, ...rest } = crop;

                  const formData = new FormData();
                  formData.append("crop", JSON.stringify(rest));
                  formData.append("logo", image, "image.png");
                  uploadCompanyLogoMutate(formData);
                }}
                onDelete={async () => {
                  deleteCompanyLogoMutate();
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
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default CompanySettings;
