import { Suspense } from "react";
import type { Metadata } from "next";
import { DonorCardsSkeleton } from "@/components/donors/donor-card";
import SearchView from "@/components/donors/search-view";

export const metadata: Metadata = {
  title: "Search Donors",
  description: "Find blood donors by blood group, district and upazila.",
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <DonorCardsSkeleton />
        </div>
      }
    >
      <SearchView />
    </Suspense>
  );
}
