"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useStatusBreakdown } from "@/hooks/use-charts";
import { getErrorMessage } from "@/lib/api";
import { DONATION_STATUS_LABELS } from "@/lib/constants";
import { formatNumber } from "@/lib/format";
import type { DonationStatus } from "@/lib/types";

const BAR_COLORS: Record<DonationStatus, string> = {
  pending: "bg-amber-500",
  inprogress: "bg-sky-500",
  done: "bg-accent",
  canceled: "bg-destructive",
};

export default function StatusBreakdown() {
  const { data, isPending, isError, error, refetch } = useStatusBreakdown();

  const items = data?.data ?? [];
  const total = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          Requests by status
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {isPending
            ? "Loading..."
            : `${formatNumber(total)} requests in total`}
        </p>
      </CardHeader>

      <CardContent className="space-y-5">
        {isPending &&
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}

        {isError && (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <p className="text-destructive">{getErrorMessage(error)}</p>
            <Button variant="outline" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        )}

        {!isPending &&
          !isError &&
          items.map((item) => {
            const percent =
              total > 0 ? Math.round((item.count / total) * 100) : 0;

            return (
              <div key={item.status} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">
                    {DONATION_STATUS_LABELS[item.status]}
                  </span>
                  <span className="text-muted-foreground">
                    {formatNumber(item.count)} ({percent}%)
                  </span>
                </div>
                <div
                  className="h-2.5 overflow-hidden rounded-full bg-muted"
                  aria-hidden
                >
                  <div
                    className={`h-full rounded-full transition-all ${BAR_COLORS[item.status]}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
      </CardContent>
    </Card>
  );
}
