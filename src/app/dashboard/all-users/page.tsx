import { Suspense } from "react";
import type { Metadata } from "next";
import AllUsersView from "@/components/users/all-users-view";
import { RequestsTableSkeleton } from "@/components/donation/requests-table";

export const metadata: Metadata = { title: "All Users" };

export default function AllUsersPage() {
  return (
    <Suspense fallback={<RequestsTableSkeleton rows={5} />}>
      <AllUsersView />
    </Suspense>
  );
}
