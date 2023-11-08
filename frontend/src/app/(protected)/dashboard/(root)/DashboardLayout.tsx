"use client";
import { CommonLayout } from "@/components/layout/CommonLayout";
import { User } from "@/interfaces/User";
import Container from "@mui/material/Container";
type Props = {
  children: React.ReactNode;
  me?: User;
};

const DashboardLayout = (props: Props) => {
  const { children, me } = props;

  return (
    <CommonLayout me={me}>
      <Container maxWidth="lg" disableGutters>
        {children}
      </Container>
    </CommonLayout>
  );
};

export default DashboardLayout;
