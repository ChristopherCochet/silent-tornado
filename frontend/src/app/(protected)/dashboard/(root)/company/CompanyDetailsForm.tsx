"use client";
import { useAutosaveForm } from "@/app/(components)/(input)/Autosave";
import { TextFieldController } from "@/app/(components)/(input)/TextFieldController";
import { UrlFieldController } from "@/app/(components)/(input)/UrlFieldController";
import { useNavigation } from "@/hooks/navigation";
import { useSnackbar } from "@/hooks/snackbar";
import { Company } from "@/interfaces/Company";
import { updateCompany } from "@/services/company.client";
import Stack from "@mui/material/Stack";
import { useMutation } from "@tanstack/react-query";
import { useTransition } from "react";
import { useCompanyContext } from "./CompanyContext";

type Props = {};

const CompanyDetailsForm = (props: Props) => {
  const { company } = useCompanyContext();

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();
  const [isPending, startTransition] = useTransition();
  const router = useNavigation();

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

  const defaultValues = {
    ...company,
  };

  //   const onSave = (data: Partial<Company>) => updateCompanyMutate(data);
  const onSave = (data: Partial<Company>) => console.log(data);

  const { control } = useAutosaveForm({
    defaultValues,
    onSave,
    mode: "onChange",
  });

  return (
    <Stack spacing={2}>
      <TextFieldController
        control={control}
        name="name"
        label="Company name"
        required
        helperText="The name of your company"
      />
      <UrlFieldController
        control={control}
        name="website"
        label="Company website"
        helperText="The website of your company"
      />
    </Stack>
  );
};

export default CompanyDetailsForm;
