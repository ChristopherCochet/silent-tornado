import { getMe } from "@/services/auth";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import UserSettings from "./UserSettings";
import t from "./translations";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: t.metadata.title,
};

export default async function UserSettingsPage() {
  const user = await getMe();

  if (!user) {
    redirect("/auth/login");
  }

  return <UserSettings user={user} />;
}
