import { Suspense } from "react";
import type { Metadata } from "next";
import { PublicRequestsSkeleton } from "@/components/donation/public-request-card";
import PublicRequestsView from "@/components/donation/public-requests-view";

export const metadata: Metadata = {
  title: "Blood Donation Requests",
  description:
    "Browse pending blood donation requests and help someone in need.",
};

export default function DonationRequestsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <PublicRequestsSkeleton />
        </div>
      }
    >
      <PublicRequestsView />
    </Suspense>
  );
}
