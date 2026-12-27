"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SearchX, UsersRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/landing/section-heading";
import Pagination from "@/components/shared/pagination";
import { useDonorSearch } from "@/hooks/use-donor-search";
import { getErrorMessage } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";
import { getDistricts, getUpazilas } from "@/lib/locations";
import { cn } from "@/lib/utils";
import DonorCard, { DonorCardsSkeleton } from "./donor-card";
import SearchForm, { type SearchFilters } from "./search-form";

const PAGE_SIZE = 12;

const buildUrl = (pathname: string, filters: SearchFilters, page = 1) => {
  const params = new URLSearchParams();
  if (filters.bloodGroup) params.set("bloodGroup", filters.bloodGroup);
  if (filters.district) params.set("district", filters.district);
  if (filters.upazila) params.set("upazila", filters.upazila);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
};

export default function SearchView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [resetCount, setResetCount] = useState(0);

  // URL থেকে পড়া প্রতিটা মান যাচাই করা হয়, ভুল হলে খালি ধরা হয়
  const bloodGroup =
    BLOOD_GROUPS.find((g) => g === searchParams.get("bloodGroup")) ?? "";
  const district =
    getDistricts().find((d) => d.name === searchParams.get("district"))?.name ??
    "";
  const upazila = district
    ? (getUpazilas(district).find((u) => u.name === searchParams.get("upazila"))
        ?.name ?? "")
    : "";
  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  const filters: SearchFilters = { bloodGroup, district, upazila };
  // গ্রুপ না বাছা পর্যন্ত কোনো ডোনার দেখানো হয় না (রিকোয়ারমেন্ট)
  const hasSearched = Boolean(bloodGroup);

  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    useDonorSearch({
      bloodGroup,
      district,
      upazila,
      page,
      limit: PAGE_SIZE,
    });

  const donors = data?.data ?? [];
  const meta = data?.meta;

  // পেজ নম্বর শেষ পেজের চেয়ে বড় হলে শেষ পেজে নিয়ে যায়
  useEffect(() => {
    if (isPlaceholderData || !meta || page <= meta.totalPages) return;
    router.replace(buildUrl(pathname, filters, meta.totalPages), {
      scroll: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaceholderData, meta, page, pathname, router]);

  const search = (next: SearchFilters, nextPage = 1) =>
    router.push(buildUrl(pathname, next, nextPage), { scroll: false });

  const goToPage = (nextPage: number) => {
    search(filters, nextPage);
    document
      .getElementById("results")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const reset = () => {
    setResetCount((count) => count + 1);
    router.push(pathname);
  };

  const where = upazila
    ? `${upazila}, ${district}`
    : district || "all of Bangladesh";
  const currentUrl = buildUrl(pathname, filters, page);
  const loginHref = `/login?callbackUrl=${encodeURIComponent(currentUrl)}`;

  // ফল না পেলে একটা ধাপ শিথিল করার প্রস্তাব
  const widen = upazila
    ? {
        label: `Search all of ${district}`,
        next: { bloodGroup, district, upazila: "" },
      }
    : district
      ? {
          label: "Search all districts",
          next: { bloodGroup, district: "", upazila: "" },
        }
      : null;

  const isEmpty = hasSearched && !isPending && !isError && donors.length === 0;

  return (
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeading
        eyebrow="Search donors"
        title="Find a blood donor near you"
        description="Choose a blood group and, if you like, narrow it down by location."
      />

      <SearchForm
        // URL বদলালে (Back, হোমের বাটন ইত্যাদি) ফর্ম নতুন মানে ভরে যায়
        key={`${bloodGroup}|${district}|${upazila}|${resetCount}`}
        initial={filters}
        onSearch={(next) => search(next)}
        onReset={reset}
        showReset={hasSearched}
      />

      <section
        id="results"
        aria-live="polite"
        className="scroll-mt-24 space-y-6"
      >
        {!hasSearched && (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <UsersRound className="size-12 text-muted-foreground" />
            <h2 className="text-xl">Ready when you are</h2>
            <p className="max-w-md text-muted-foreground">
              Pick a blood group above and press Search to see available donors.
            </p>
          </div>
        )}

        {hasSearched && isPending && <DonorCardsSkeleton />}

        {hasSearched && isError && (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <p className="text-destructive">{getErrorMessage(error)}</p>
            <Button variant="outline" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        )}

        {isEmpty && (
          <div className="flex flex-col items-center gap-4 py-12 text-center">
            <SearchX className="size-12 text-muted-foreground" />
            <h2 className="text-xl">
              No {bloodGroup} donors found in {where}
            </h2>
            <p className="max-w-md text-muted-foreground">
              Try a wider area, or check the donation requests page to post your
              own request.
            </p>
            {widen && (
              <Button variant="outline" onClick={() => search(widen.next)}>
                {widen.label}
              </Button>
            )}
          </div>
        )}

        {hasSearched && !isPending && !isError && donors.length > 0 && meta && (
          <>
            <h2 className="text-xl">
              {meta.total} {bloodGroup} {meta.total === 1 ? "donor" : "donors"}{" "}
              in {where}
            </h2>

            <div
              className={cn(
                "grid gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-3",
                isPlaceholderData && "opacity-60",
              )}
            >
              {donors.map((donor) => (
                <DonorCard key={donor.id} donor={donor} loginHref={loginHref} />
              ))}
            </div>
          </>
        )}

        {hasSearched && meta && (
          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            onPageChange={goToPage}
            disabled={isPlaceholderData}
          />
        )}
      </section>
    </main>
  );
}
