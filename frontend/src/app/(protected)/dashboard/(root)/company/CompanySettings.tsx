import { PageHeading } from "@/app/(components)/PageHeading";
import {
  Permission,
  getPermission,
} from "@/app/(utils)/(authorization)/Permission";
import { config } from "@/config";
import { User } from "@/interfaces/User";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import Link from "next/link";
import CompanyCapContainer from "./CompanyCapContainer";
import { CompanyProvider } from "./CompanyContext";
import CompanyDetailsForm from "./CompanyDetailsForm";
import CompanyLogoSettings from "./CompanyLogoSettings";
import t from "./translations";

type Props = {
  me: User;
};

const CompanySettings = (props: Props) => {
  const { me } = props;

  const company = me?.company;

  const hasPermission = getPermission(me, [Permission.updateCompany]);

  return (
    <Stack spacing={1}>
      <PageHeading
        title={t.heading.title}
        description={t.heading.description}
      />
      <Box>
        <Button
          startIcon={<ChevronLeft />}
          color="inherit"
          href="/"
          LinkComponent={Link}
        >
          {t.common.home}
        </Button>
      </Box>
      <Card>
        <CardHeader title={t.card.title} />
        <CardContent>
          <CompanyProvider company={company} readOnly={!hasPermission}>
            <Stack spacing={2}>
              <CompanyDetailsForm />
              <CompanyCapContainer />
              {config.features.fileUpload && <CompanyLogoSettings />}
            </Stack>
          </CompanyProvider>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default CompanySettings;
