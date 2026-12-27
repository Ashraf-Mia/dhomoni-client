import { Suspense } from "react";
import type { Metadata } from "next";
// import MyRequestsView from "@/components/donation/my-requests-view";
import { RequestsTableSkeleton } from "@/components/donation/requests-table";
import RequestsListView from "@/components/donation/requests-list-view";

export const metadata: Metadata = { title: "My Donation Requests" };

export default function MyDonationRequestsPage() {
  return (
    <Suspense fallback={<RequestsTableSkeleton rows={5} />}>
      <RequestsListView scope="my" />
    </Suspense>
  );
}
