"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { ApiResponse, DonorResult, PaginationMeta } from "@/lib/types";

type Params = {
  bloodGroup: string;
  district?: string;
  upazila?: string;
  page?: number;
  limit?: number;
};

export function useDonorSearch({
  bloodGroup,
  district,
  upazila,
  page = 1,
  limit = 12,
}: Params) {
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const loggedIn = Boolean(session);

  return useQuery({
    queryKey: [
      "donors",
      "search",
      loggedIn,
      { bloodGroup, district, upazila, page, limit },
    ],

    enabled: Boolean(bloodGroup) && !sessionPending,
    placeholderData: keepPreviousData,
    queryFn: () => {
      const params = new URLSearchParams({
        bloodGroup,
        page: String(page),
        limit: String(limit),
      });
      if (district) params.set("district", district);
      if (upazila) params.set("upazila", upazila);

      return apiFetch<ApiResponse<DonorResult[], PaginationMeta>>(
        `/donors?${params}`,
        {
          auth: loggedIn,
        },
      );
    },
  });
}
