"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Droplet } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import SectionHeading from "@/components/landing/section-heading";
import Pagination from "@/components/shared/pagination";
import { usePublicRequests } from "@/hooks/use-public-requests";
import { getErrorMessage } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import PublicRequestCard, {
  PublicRequestsSkeleton,
} from "./public-request-card";

const PAGE_SIZE = 9;

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-10 min-w-12 rounded-full border px-4 text-sm font-semibold transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "bg-card hover:border-primary/50 hover:text-primary",
      )}
    >
      {children}
    </button>
  );
}

export default function PublicRequestsView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;
  const rawGroup = searchParams.get("bloodGroup");
  const bloodGroup = BLOOD_GROUPS.find((g) => g === rawGroup);

  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    usePublicRequests({
      page,
      limit: PAGE_SIZE,
      bloodGroup,
    });

  const requests = data?.data ?? [];
  const meta = data?.meta;

  const buildUrl = (nextPage: number, nextGroup?: string) => {
    const params = new URLSearchParams();
    if (nextGroup) params.set("bloodGroup", nextGroup);
    if (nextPage > 1) params.set("page", String(nextPage));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  useEffect(() => {
    if (isPlaceholderData || !meta || page <= meta.totalPages) return;

    const params = new URLSearchParams(searchParams.toString());
    if (meta.totalPages > 1) params.set("page", String(meta.totalPages));
    else params.delete("page");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }, [isPlaceholderData, meta, page, pathname, router, searchParams]);

  const goToPage = (nextPage: number) => {
    router.push(buildUrl(nextPage, bloodGroup), { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeFilter = (nextGroup?: string) =>
    router.push(buildUrl(1, nextGroup), { scroll: false });

  const from = meta ? (meta.page - 1) * meta.limit + 1 : 0;
  const to = meta ? Math.min(meta.page * meta.limit, meta.total) : 0;
  const isEmpty = !isPending && !isError && requests.length === 0;

  return (
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeading
        eyebrow="Donation requests"
        title="People who need blood right now"
        description="These requests are waiting for a donor. Log in to see the full details and offer to donate."
      />

      <div className="space-y-4">
        <div
          role="group"
          aria-label="Filter by blood group"
          className="flex flex-wrap justify-center gap-2"
        >
          <FilterChip
            active={!bloodGroup}
            onClick={() => changeFilter(undefined)}
          >
            All
          </FilterChip>
          {BLOOD_GROUPS.map((group) => (
            <FilterChip
              key={group}
              active={group === bloodGroup}
              onClick={() => changeFilter(group)}
            >
              {group}
            </FilterChip>
          ))}
        </div>

        {meta && meta.total > 0 && (
          <p className="text-center text-sm text-muted-foreground">
            Showing {from}–{to} of {meta.total} pending{" "}
            {meta.total === 1 ? "request" : "requests"}
          </p>
        )}
      </div>

      {isPending && <PublicRequestsSkeleton />}

      {isError && (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="text-destructive">{getErrorMessage(error)}</p>
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      )}

      {isEmpty && (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <Droplet className="size-12 text-muted-foreground" />
          <p className="max-w-md text-muted-foreground">
            {bloodGroup
              ? `No pending ${bloodGroup} requests right now.`
              : "There are no pending requests right now. Please check back soon."}
          </p>
          {bloodGroup ? (
            <Button variant="outline" onClick={() => changeFilter(undefined)}>
              Show all requests
            </Button>
          ) : (
            <Link
              href="/dashboard/create-donation-request"
              className={buttonVariants({ variant: "outline" })}
            >
              Create a request
            </Link>
          )}
        </div>
      )}

      {!isPending && !isError && requests.length > 0 && (
        <div
          className={cn(
            "grid gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-3",
            isPlaceholderData && "opacity-60",
          )}
        >
          {requests.map((request) => (
            <PublicRequestCard key={request.id} request={request} />
          ))}
        </div>
      )}

      {meta && (
        <Pagination
          page={meta.page}
          totalPages={meta.totalPages}
          onPageChange={goToPage}
          disabled={isPlaceholderData}
        />
      )}
    </main>
  );
}
