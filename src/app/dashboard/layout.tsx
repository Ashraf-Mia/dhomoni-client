import { Suspense } from "react";
import type { Metadata } from "next";
import AuthGuard from "@/components/auth/auth-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import FullPageLoader from "@/components/shared/full-page-loader";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Suspense lets the auth guard (which reads the current URL) stream in
    // after prerendering instead of blocking the production build.
    <Suspense fallback={<FullPageLoader />}>
      <AuthGuard>
        <DashboardShell>{children}</DashboardShell>
      </AuthGuard>
    </Suspense>
  );
}
