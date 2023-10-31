import { PageHeading } from "@/app/(components)/PageHeading";
import { Submission } from "@/interfaces/Submission";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import SubmissionsTable from "./SubmissionsTable";

type Props = {
  submissions: Submission[];
};

const SubmissionsPage = (props: Props) => {
  const { submissions } = props;

  return (
    <Stack spacing={1} alignItems="center">
      <PageHeading
        title="Submissions"
        description="The submissions of the users for the quiz is displayed here."
      />
      <Container maxWidth="lg" disableGutters>
        <SubmissionsTable submissions={submissions} />
      </Container>
    </Stack>
  );
};

export default SubmissionsPage;
