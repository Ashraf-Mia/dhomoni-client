"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type {
  ApiResponse,
  ChartRange,
  RequestsChartData,
  StatusCount,
} from "@/lib/types";

function useStatsAccess() {
  const { data: session } = authClient.useSession();
  const role = session?.user.role;
  return {
    userId: session?.user.id,
    enabled:
      Boolean(session?.user.id) && (role === "admin" || role === "volunteer"),
  };
}

export function useRequestsChart(range: ChartRange) {
  const { userId, enabled } = useStatsAccess();

  return useQuery({
    queryKey: ["stats", "requests-chart", userId, range],
    enabled,
    staleTime: 0,
    // রেঞ্জ বদলের সময় আগের চার্ট ধরে রাখে, ফাঁকা ঝলকানি আসে না
    placeholderData: keepPreviousData,
    queryFn: () =>
      apiFetch<ApiResponse<RequestsChartData>>(
        `/stats/requests-chart?range=${range}`,
      ),
  });
}

export function useStatusBreakdown() {
  const { userId, enabled } = useStatsAccess();

  return useQuery({
    queryKey: ["stats", "requests-by-status", userId],
    enabled,
    staleTime: 0,
    queryFn: () =>
      apiFetch<ApiResponse<StatusCount[]>>("/stats/requests-by-status"),
  });
}
