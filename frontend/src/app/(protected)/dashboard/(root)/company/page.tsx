import { getMe } from "@/services/auth";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import CompanySettings from "./CompanySettings";
import t from "./translations";

export const metadata: Metadata = {
  title: t.metadata.title,
};

export default async function CompanyHomepage() {
  const me = await getMe();

  if (!me?.company) {
    notFound();
  }

  return <CompanySettings company={me.company} />;
}
