"use client";
import { NumberFieldController } from "@/app/(components)/(input)/NumberFieldController";
import { Company } from "@/interfaces/Company";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";
import { useCompanyContext } from "./CompanyContext";

type Props = {};

const CompanyCapContainer = (props: Props) => {
  const { company } = useCompanyContext();

  const defaultValues = {
    ...company,
  };

  const { control } = useForm<Partial<Company>>({
    defaultValues,
  });

  return (
    <Stack spacing={2}>
      {company.quizzesCap === 0 && (
        <Alert severity="warning" variant="outlined">
          You have reached your limit of quizzes. Please delete some quizzes to
          create more.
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
          You have reached your limit of submissions for this month. You can
          either wait for the next month or delete some submissions so that your
          leads can submit more.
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
    </Stack>
  );
};

export default CompanyCapContainer;
