import { getMe } from "@/services/auth";

import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({ children }) {
  const me = await getMe();

  if (!me) {
    redirect("/auth/login");
  }

  return <>{children}</>;
}
