import { getMe } from "@/services/auth";
import { getUsersByCompany } from "@/services/company";
import { notFound } from "next/navigation";
import CompanyUsers from "./CompanyUsers";

type Props = {};

const Page = async (props: Props) => {
  const me = await getMe();

  if (!me?.company) {
    notFound();
  }

  const users = await getUsersByCompany();

  return <CompanyUsers users={users || []} />;
};

export default Page;
