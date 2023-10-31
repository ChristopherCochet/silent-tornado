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
import t from "./translations";

const CompanyDetailsForm = () => {
  const { company, readOnly } = useCompanyContext();

  const { showSuccessSnackbar, showErrorSnackbar } = useSnackbar();
  const [_, startTransition] = useTransition();
  const router = useNavigation();

  const { mutate: updateCompanyMutate } = useMutation({
    mutationFn: async (data: Partial<Company>) => await updateCompany(data),
    onSuccess: () => {
      startTransition(() => {
        router.refresh();
        showSuccessSnackbar(t.detailsForm.toast.success);
      });
    },
    onError: () => {
      showErrorSnackbar(t.detailsForm.toast.error);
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
    <Stack spacing={2}>
      <TextFieldController
        control={control}
        name="name"
        label={t.detailsForm.input.name.label}
        required
        helperText={t.detailsForm.input.name.helperText}
        disabled={readOnly}
      />
      <UrlFieldController
        control={control}
        name="website"
        label={t.detailsForm.input.website.label}
        helperText={t.detailsForm.input.website.helperText}
        disabled={readOnly}
      />
    </Stack>
  );
};

export default CompanyDetailsForm;
