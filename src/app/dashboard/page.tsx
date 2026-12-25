"use client";

import DonorHome from "@/components/dashboard/donor-home";
import WelcomeBanner from "@/components/dashboard/welcome-banner";
import { authClient } from "@/lib/auth-client";

export default function DashboardHome() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  if (!user) return null;

  if (user.role === "donor") return <DonorHome />;

  // Admin ও Volunteer: স্ট্যাট কার্ড নম্বর ১৯-এ যোগ হবে

  return (
    <WelcomeBanner
      name={user.name}
      description="Here is an overview of Dhomoni activity."
    />
  );
}
