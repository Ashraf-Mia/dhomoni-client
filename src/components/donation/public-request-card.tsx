import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, formatTime } from "@/lib/format";
import type { PublicRequest } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function PublicRequestCard({
  request,
}: {
  request: PublicRequest;
}) {
  return (
    <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="flex flex-1 flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <p className="text-sm text-muted-foreground">Needs blood for</p>
            <h3 className="truncate text-xl" title={request.recipientName}>
              {request.recipientName}
            </h3>
          </div>
          <div
            aria-label={`Blood group ${request.bloodGroup}`}
            className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary font-heading text-lg font-bold text-primary-foreground"
          >
            {request.bloodGroup}
          </div>
        </div>

        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-3">
            <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
            <span>
              {request.recipientUpazila}, {request.recipientDistrict}
            </span>
          </li>
          <li className="flex items-center gap-3">
            <CalendarDays
              className="size-4 shrink-0 text-primary"
              aria-hidden
            />
            <span>{formatDate(request.donationDate)}</span>
          </li>
          <li className="flex items-center gap-3">
            <Clock className="size-4 shrink-0 text-primary" aria-hidden />
            <span>{formatTime(request.donationTime)}</span>
          </li>
        </ul>

        <Link
          href={`/donation-requests/${request.id}`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-auto w-full",
          )}
        >
          View details
        </Link>
      </CardContent>
    </Card>
  );
}

export function PublicRequestsSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div aria-busy="true" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="h-64 w-full rounded-xl" />
      ))}
    </div>
  );
}
