"use client";
import { PageHeading } from "@/app/(components)/PageHeading";
import { useNavigation } from "@/hooks/navigation";
import { Company } from "@/interfaces/Company";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import CompanyCapContainer from "./CompanyCapContainer";
import { CompanyProvider } from "./CompanyContext";
import CompanyDetailsForm from "./CompanyDetailsForm";
import CompanyLogoSettings from "./CompanyLogoSettings";

type Props = {
  company: Company;
};

const CompanySettings = (props: Props) => {
  const { company } = props;

  const router = useNavigation();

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
          <CompanyProvider company={company}>
            <Stack spacing={2}>
              <CompanyDetailsForm />
              <CompanyCapContainer />
              <CompanyLogoSettings />
            </Stack>
          </CompanyProvider>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default CompanySettings;
