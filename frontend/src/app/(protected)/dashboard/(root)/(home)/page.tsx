import { getMe } from "@/services/auth";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { DashboardHome } from "./DashboardHome";
import t from "./translations";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: t.metadata.title,
};

export default async function DashboardHomepage() {
  const me = await getMe();

  if (!me) {
    redirect("/auth/login");
  }

  return <DashboardHome me={me} />;
}
