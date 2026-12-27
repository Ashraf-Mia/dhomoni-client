"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import type { ApiResponse, PaginationMeta, PublicRequest } from "@/lib/types";

type Params = { page?: number; limit?: number; bloodGroup?: string };

export function usePublicRequests({
  page = 1,
  limit = 9,
  bloodGroup,
}: Params = {}) {
  return useQuery({
    queryKey: ["donation-requests", "public", { page, limit, bloodGroup }],
    placeholderData: keepPreviousData,
    queryFn: () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (bloodGroup) params.set("bloodGroup", bloodGroup);
      return apiFetch<ApiResponse<PublicRequest[], PaginationMeta>>(
        `/donation-requests/public?${params}`,
        { auth: false },
      );
    },
  });
}
