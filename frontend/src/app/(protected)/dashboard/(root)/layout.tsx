import { getMe } from "@/services/auth";
import { redirect } from "next/navigation";
import DashboardLayout from "./DashboardLayout";

export default async function DashboardRootLayout({ children }) {
  const me = await getMe();

  if (!me) {
    redirect("/auth/login");
  }

  return <DashboardLayout me={me}>{children}</DashboardLayout>;
}
