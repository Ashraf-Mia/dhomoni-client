"use client";

import { Droplet, HandCoins, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatCurrency, formatNumber } from "@/lib/format";
import { useOverview } from "@/hooks/use-overview";
import StatCard from "./stat-card";
import WelcomeBanner from "./welcome-banner";
import RequestsChart from "./requests-chart";
import StatusBreakdown from "./status-breakdown";

export default function AdminHome() {
  const { data: session } = authClient.useSession();
  const { data, isPending, isError, error, refetch } = useOverview();

  const stats = data?.data;
  const isAdmin = session?.user.role === "admin";

  return (
    <div className="space-y-6">
      <WelcomeBanner
        name={session?.user.name}
        description={
          isAdmin
            ? "Here is an overview of everything happening on Dhomoni."
            : "Help coordinate blood requests and keep donations moving."
        }
      />

      {isError ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border bg-card py-10 text-center">
          <p className="text-destructive">{getErrorMessage(error)}</p>
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <section
          aria-label="Statistics"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <StatCard
            icon={Users}
            tone="primary"
            title="Total donors"
            loading={isPending}
            value={stats ? formatNumber(stats.totalDonors) : undefined}
            hint={
              stats
                ? `Out of ${formatNumber(stats.totalUsers)} registered users`
                : undefined
            }
          />
          <StatCard
            icon={HandCoins}
            tone="accent"
            title="Total funding"
            loading={isPending}
            value={stats ? formatCurrency(stats.totalFunding) : undefined}
            hint="Contributed by supporters"
          />
          <StatCard
            icon={Droplet}
            tone="secondary"
            title="Total blood donation requests"
            loading={isPending}
            value={stats ? formatNumber(stats.totalRequests) : undefined}
            hint="Created by all users"
          />
        </section>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RequestsChart />
        </div>
        <StatusBreakdown />
      </div>
    </div>
  );
}
