import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getInitials } from "@/lib/format";
import type { DonorResult } from "@/lib/types";

type Props = {
  donor: DonorResult;
  // ইমেইল না থাকলে লগইনের লিংক, লগইনের পর এই সার্চেই ফিরে আসে
  loginHref: string;
};

export default function DonorCard({ donor, loginHref }: Props) {
  return (
    <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="flex flex-1 flex-col gap-5">
        <div className="flex items-center gap-4">
          <Avatar className="size-14 border">
            <AvatarImage src={donor.image ?? undefined} alt={donor.name} />
            <AvatarFallback className="bg-primary/10 font-medium text-primary">
              {getInitials(donor.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 space-y-1">
            <h3 className="truncate text-lg" title={donor.name}>
              {donor.name}
            </h3>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" aria-hidden />
              <span className="truncate">
                {donor.upazila}, {donor.district}
              </span>
            </p>
          </div>

          <div
            aria-label={`Blood group ${donor.bloodGroup}`}
            className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary font-heading font-bold text-primary-foreground"
          >
            {donor.bloodGroup}
          </div>
        </div>

        <div className="mt-auto border-t pt-4 text-sm">
          {donor.email ? (
            <a
              href={`mailto:${donor.email}`}
              className="flex items-center gap-2 break-all transition-colors hover:text-primary"
            >
              <Mail className="size-4 shrink-0 text-primary" aria-hidden />
              {donor.email}
            </a>
          ) : (
            <Link
              href={loginHref}
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4 shrink-0" aria-hidden />
              Log in to see contact details
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function DonorCardsSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div aria-busy="true" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="h-40 w-full rounded-xl" />
      ))}
    </div>
  );
}
