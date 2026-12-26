"use client";

import AdminHome from "@/components/dashboard/admin-home";
import DonorHome from "@/components/dashboard/donor-home";
// import WelcomeBanner from "@/components/dashboard/welcome-banner";
import { authClient } from "@/lib/auth-client";

export default function DashboardHome() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  if (!user) return null;

  // if (user.role === "donor") return <DonorHome />;
  if ((user.role ?? "donor") === "donor") return <DonorHome />;

  return <AdminHome />;
}
