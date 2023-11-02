import { getMe } from "@/services/auth";
import { redirect } from "next/navigation";
import AuthWrapper from "./AuthWrapper";

export const dynamic = "force-dynamic";

export default async function AuthLayout({ children }) {
  const me = await getMe();

  if (me) {
    redirect("/dashboard");
  }

  return <AuthWrapper>{children}</AuthWrapper>;
}
