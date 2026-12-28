import { Suspense } from "react";
import type { Metadata } from "next";
import AuthGuard from "@/components/auth/auth-guard";
import { RequestsTableSkeleton } from "@/components/donation/requests-table";
import FundingView from "@/components/funding/funding-view";

export const metadata: Metadata = {
  title: "Funding",
  description: "Support Dhomoni's blood donation mission.",
};

export default function FundingPage() {
  return (
    <AuthGuard>
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
            <RequestsTableSkeleton rows={5} />
          </div>
        }
      >
        <FundingView />
      </Suspense>
    </AuthGuard>
  );
}
