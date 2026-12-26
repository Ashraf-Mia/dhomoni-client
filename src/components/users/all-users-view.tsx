"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Pagination from "@/components/shared/pagination";
import { RequestsTableSkeleton } from "@/components/donation/requests-table";
import UsersTable from "@/components/users/users-table";
import UserStatusFilter from "@/components/users/user-status-filter";
import { useUsers } from "@/hooks/use-users";
import { getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { USER_STATUSES, USER_STATUS_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;
// const PAGE_SIZE = 3;

export default function AllUsersView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { data: session } = authClient.useSession();

  // URL থেকে পড়া মান যাচাই করে নেওয়া হয়, ভুল হলে ডিফল্টে ফিরে যায়
  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;
  const rawStatus = searchParams.get("status");
  const status = USER_STATUSES.find((s) => s === rawStatus);

  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    useUsers({
      page,
      limit: PAGE_SIZE,
      status,
    });

  const users = data?.data ?? [];
  const meta = data?.meta;

  const buildUrl = (nextPage: number, nextStatus?: string) => {
    const params = new URLSearchParams();
    if (nextStatus) params.set("status", nextStatus);
    if (nextPage > 1) params.set("page", String(nextPage));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  // পেজ নম্বর শেষ পেজের চেয়ে বড় হলে (যেমন ব্লক করে তালিকা ছোট হলে) শেষ পেজে নিয়ে যায়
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
  const isEmpty = !isPending && !isError && users.length === 0;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl">All Users</h1>
        <p className="text-muted-foreground">
          Manage roles and access for everyone on Dhomoni.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-4 py-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <UserStatusFilter value={status} onChange={changeFilter} />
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
              <Users className="size-10 text-muted-foreground" />
              <p className="text-muted-foreground">
                {status
                  ? `No ${USER_STATUS_LABELS[status].toLowerCase()} users found.`
                  : "No users found."}
              </p>
              {status && (
                <Button
                  variant="outline"
                  onClick={() => changeFilter(undefined)}
                >
                  Clear filter
                </Button>
              )}
            </div>
          )}

          {!isPending && !isError && users.length > 0 && (
            <div
              className={cn(
                "transition-opacity",
                isPlaceholderData && "opacity-60",
              )}
            >
              <UsersTable users={users} currentUserId={session?.user.id} />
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
