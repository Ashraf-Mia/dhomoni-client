"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useRequestsChart } from "@/hooks/use-charts";
import { getErrorMessage } from "@/lib/api";
import { formatNumber } from "@/lib/format";
import type { ChartRange, RequestsChartPoint } from "@/lib/types";
import { cn } from "@/lib/utils";

const RANGES: { value: ChartRange; label: string; caption: string }[] = [
  { value: "daily", label: "Daily", caption: "last 14 days" },
  { value: "weekly", label: "Weekly", caption: "last 8 weeks" },
  { value: "monthly", label: "Monthly", caption: "last 6 months" },
];

type TooltipProps = {
  active?: boolean;
  payload?: { payload: RequestsChartPoint }[];
};

function PointTooltip({ active, payload }: TooltipProps) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;

  return (
    <div className="rounded-lg border bg-card px-3 py-2 text-sm shadow-md">
      <p className="font-medium">{point.tooltip}</p>
      <p className="text-muted-foreground">
        {point.count} {point.count === 1 ? "request" : "requests"}
      </p>
    </div>
  );
}

export default function RequestsChart() {
  const [range, setRange] = useState<ChartRange>("daily");
  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    useRequestsChart(range);

  const chart = data?.data;
  const caption = RANGES.find((r) => r.value === range)?.caption;

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <CardTitle className="font-heading text-xl">
            Donation requests
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {chart
              ? `${formatNumber(chart.total)} requests in the ${caption}`
              : "Requests created over time"}
          </p>
        </div>

        <div
          role="group"
          aria-label="Chart range"
          className="inline-flex w-fit rounded-lg border p-1"
        >
          {RANGES.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={range === item.value}
              onClick={() => setRange(item.value)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                range === item.value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent>
        {isPending && <Skeleton className="h-72 w-full" />}

        {isError && (
          <div className="flex h-72 flex-col items-center justify-center gap-3 text-center">
            <p className="text-destructive">{getErrorMessage(error)}</p>
            <Button variant="outline" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        )}

        {chart && chart.total === 0 && (
          <div className="flex h-72 flex-col items-center justify-center gap-3 text-center">
            <BarChart3 className="size-10 text-muted-foreground" />
            <p className="text-muted-foreground">No requests in this period.</p>
          </div>
        )}

        {chart && chart.total > 0 && (
          <div
            className={cn(
              "h-72 w-full transition-opacity",
              isPlaceholderData && "opacity-60",
            )}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chart.points}
                margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  interval="preserveStartEnd"
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  width={32}
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                />
                <Tooltip
                  content={<PointTooltip />}
                  cursor={{ fill: "var(--muted)" }}
                />
                <Bar
                  dataKey="count"
                  fill="var(--primary)"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={36}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
