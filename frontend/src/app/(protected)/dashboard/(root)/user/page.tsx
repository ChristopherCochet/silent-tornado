import { getMe } from "@/services/auth";
import { Metadata } from "next";
import UserSettings from "./UserSettings";
import t from "./translations";

export const metadata: Metadata = {
  title: t.metadata.title,
};

export default async function UserSettingsPage() {
  const me = await getMe();

  return <UserSettings user={me!} />;
}
