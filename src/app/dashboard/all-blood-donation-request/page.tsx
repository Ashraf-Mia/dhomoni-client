import { Suspense } from "react";
import type { Metadata } from "next";
import RequestsListView from "@/components/donation/requests-list-view";
import { RequestsTableSkeleton } from "@/components/donation/requests-table";

export const metadata: Metadata = { title: "All Blood Donation Requests" };

export default function AllBloodDonationRequestPage() {
  return (
    <Suspense fallback={<RequestsTableSkeleton rows={5} />}>
      <RequestsListView scope="all" />
    </Suspense>
  );
}
