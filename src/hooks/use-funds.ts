"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { ApiResponse, FundingItem, FundingMeta } from "@/lib/types";

type Params = { page?: number; limit?: number };

export function useFunds({ page = 1, limit = 10 }: Params = {}) {
  const { data: session } = authClient.useSession();
  const userId = session?.user.id;

  return useQuery({
    queryKey: ["funding", "list", userId, { page, limit }],
    enabled: Boolean(userId),
    staleTime: 0,
    placeholderData: keepPreviousData,
    queryFn: () =>
      apiFetch<ApiResponse<FundingItem[], FundingMeta>>(
        `/funding?page=${page}&limit=${limit}`,
      ),
  });
}
