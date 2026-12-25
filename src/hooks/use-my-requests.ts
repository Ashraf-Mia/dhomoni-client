"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { ApiResponse, DonationRequest, PaginationMeta } from "@/lib/types";

type Params = { page?: number; limit?: number; status?: string };

export function useMyRequests({ page = 1, limit = 10, status }: Params = {}) {
  const { data: session } = authClient.useSession();
  const userId = session?.user.id;

  return useQuery({
    // userId কী-তে আছে, তাই অন্য ইউজারের ডেটা কখনো মিশবে না
    queryKey: ["donation-requests", "my", userId, { page, limit, status }],
    enabled: Boolean(userId),
    placeholderData: keepPreviousData,
    queryFn: () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (status) params.set("status", status);
      return apiFetch<ApiResponse<DonationRequest[], PaginationMeta>>(
        `/donation-requests/my?${params}`,
      );
    },
  });
}
