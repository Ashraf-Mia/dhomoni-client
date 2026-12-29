"use client";

import { useQuery } from "@tanstack/react-query";
import { ApiError, apiFetch } from "@/lib/api";
import type { ApiResponse, DonationRequest } from "@/lib/types";

export function useRequest(id: string) {
  return useQuery({
    queryKey: ["donation-requests", "detail", id],
    queryFn: () =>
      apiFetch<ApiResponse<DonationRequest>>(`/donation-requests/${id}`),

    retry: (count, error) =>
      !(error instanceof ApiError && error.status < 500) && count < 1,
  });
}
