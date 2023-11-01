import { getMe } from "@/services/auth";
import { getUsersByCompany } from "@/services/company";
import Stack from "@mui/material/Stack";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import CompanyUsersTable from "./(users-table)/CompanyUsersTable";
import CompanySettings from "./CompanySettings";
import t from "./translations";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: t.metadata.title,
};

export default async function CompanyHomepage() {
  const [me, users] = await Promise.all([getMe(), getUsersByCompany()]);

  if (!me?.company) {
    notFound();
  }

  return (
    <Stack spacing={2}>
      <CompanySettings me={me} />
      <CompanyUsersTable users={users || []} me={me} />
    </Stack>
  );
}
