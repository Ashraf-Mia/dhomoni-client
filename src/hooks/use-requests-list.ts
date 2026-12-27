"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { ApiResponse, DonationRequest, PaginationMeta } from "@/lib/types";

export type RequestsScope = "my" | "all";

type Params = { page?: number; limit?: number; status?: string };

export function useRequestsList(
  scope: RequestsScope,
  { page = 1, limit = 10, status }: Params = {},
) {
  const { data: session } = authClient.useSession();
  const userId = session?.user.id;
  const role = session?.user.role;

  // "all" শুধু admin ও volunteer-এর জন্য
  const allowed = scope === "my" || role === "admin" || role === "volunteer";

  return useQuery({
    queryKey: ["donation-requests", scope, userId, { page, limit, status }],
    enabled: Boolean(userId) && allowed,
    placeholderData: keepPreviousData,
    queryFn: () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (status) params.set("status", status);
      const path =
        scope === "my" ? "/donation-requests/my" : "/donation-requests";
      return apiFetch<ApiResponse<DonationRequest[], PaginationMeta>>(
        `${path}?${params}`,
      );
    },
  });
}
