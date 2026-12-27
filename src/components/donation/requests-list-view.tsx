"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ClipboardList, Plus } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Pagination from "@/components/shared/pagination";
import RequestActions from "@/components/donation/request-actions";
import RequestsTable, {
  RequestsTableSkeleton,
} from "@/components/donation/requests-table";
import StatusFilter from "@/components/donation/status-filter";
import { useRequestsList, type RequestsScope } from "@/hooks/use-requests-list";
import { getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { DONATION_STATUSES, DONATION_STATUS_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;

export default function RequestsListView({ scope }: { scope: RequestsScope }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { data: session } = authClient.useSession();

  const isAll = scope === "all";
  const isVolunteer = session?.user.role === "volunteer";

  // URL থেকে পড়া মান যাচাই করে নেওয়া হয়, ভুল হলে ডিফল্টে ফিরে যাওয়ার জন্য
  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;
  const rawStatus = searchParams.get("status");
  const status = DONATION_STATUSES.find((s) => s === rawStatus);

  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    useRequestsList(scope, { page, limit: PAGE_SIZE, status });

  const requests = data?.data ?? [];
  const meta = data?.meta;

  const buildUrl = (nextPage: number, nextStatus?: string) => {
    const params = new URLSearchParams();
    if (nextStatus) params.set("status", nextStatus);
    if (nextPage > 1) params.set("page", String(nextPage));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  // পেজ নম্বর শেষ পেজের চেয়ে বড় হলে শেষ পেজে নিয়ে যাাওয়ার জন্য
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

  const goToPage = (nextPage: number) =>
    router.push(buildUrl(nextPage, status), { scroll: false });

  const changeFilter = (nextStatus?: string) =>
    router.push(buildUrl(1, nextStatus), { scroll: false });

  const from = meta ? (meta.page - 1) * meta.limit + 1 : 0;
  const to = meta ? Math.min(meta.page * meta.limit, meta.total) : 0;
  const isEmpty = !isPending && !isError && requests.length === 0;

  const title = isAll ? "All Blood Donation Requests" : "My Donation Requests";
  const description = !isAll
    ? "Track and manage the blood requests you have created."
    : isVolunteer
      ? "Browse every request and update the status of requests in progress."
      : "Manage blood donation requests from all users.";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
        {!isAll && (
          <Link
            href="/dashboard/create-donation-request"
            className={buttonVariants()}
          >
            <Plus className="size-4" />
            New request
          </Link>
        )}
      </div>

      <Card>
        <CardContent className="space-y-4 py-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <StatusFilter value={status} onChange={changeFilter} />
            {meta && meta.total > 0 && (
              <p className="text-sm text-muted-foreground">
                Showing {from}–{to} of {meta.total}
              </p>
            )}
          </div>

          {isPending && <RequestsTableSkeleton rows={5} />}

          {isError && (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <p className="text-destructive">{getErrorMessage(error)}</p>
              <Button variant="outline" onClick={() => refetch()}>
                Try again
              </Button>
            </div>
          )}

          {isEmpty && (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <ClipboardList className="size-10 text-muted-foreground" />
              {status ? (
                <>
                  <p className="text-muted-foreground">
                    No {DONATION_STATUS_LABELS[status].toLowerCase()} requests
                    found.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => changeFilter(undefined)}
                  >
                    Clear filter
                  </Button>
                </>
              ) : isAll ? (
                <p className="text-muted-foreground">
                  No donation requests have been made yet.
                </p>
              ) : (
                <>
                  <p className="text-muted-foreground">
                    You haven&apos;t made any donation requests yet.
                  </p>
                  <Link
                    href="/dashboard/create-donation-request"
                    className={buttonVariants({ variant: "outline" })}
                  >
                    Create your first request
                  </Link>
                </>
              )}
            </div>
          )}

          {!isPending && !isError && requests.length > 0 && (
            <div
              className={cn(
                "transition-opacity",
                isPlaceholderData && "opacity-60",
              )}
            >
              <RequestsTable
                requests={requests}
                showRequester={isAll}
                renderActions={(request) => (
                  <RequestActions request={request} />
                )}
              />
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
        </CardContent>
      </Card>
    </div>
  );
}
