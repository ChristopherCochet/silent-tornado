"use client";
import { NumberFieldController } from "@/app/(components)/(input)/NumberFieldController";
import { Company } from "@/interfaces/Company";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";
import { useCompanyContext } from "./CompanyContext";
import t from "./translations";

const CompanyCapContainer = () => {
  const { company } = useCompanyContext();

  const defaultValues = {
    ...company,
  };

  const { control } = useForm<Partial<Company>>({
    defaultValues,
  });

  return (
    <Stack spacing={2}>
      {company?.quizzesCap === 0 && (
        <Alert severity="warning" variant="outlined">
          {t.capContainer.quiz.alert}
        </Alert>
      )}
      <NumberFieldController
        control={control}
        name="quizzesCap"
        label={t.capContainer.quiz.input.label}
        helperText={t.capContainer.quiz.input.helperText}
        disabled
        InputLabelProps={{
          disabled: false,
        }}
        FormHelperTextProps={{
          disabled: false,
        }}
      />
      {company?.submissionsCap === 0 && (
        <Alert severity="warning" variant="outlined">
          {t.capContainer.submission.alert}
        </Alert>
      )}
      <NumberFieldController
        control={control}
        name="submissionsCap"
        label={t.capContainer.submission.input.label}
        helperText={t.capContainer.submission.input.helperText}
        disabled
        InputLabelProps={{
          disabled: false,
        }}
        FormHelperTextProps={{
          disabled: false,
        }}
      />
    </Stack>
  );
};

export default CompanyCapContainer;
