"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { ApiResponse, Overview } from "@/lib/types";

export function useOverview() {
  const { data: session } = authClient.useSession();
  const userId = session?.user.id;
  const role = session?.user.role;

  return useQuery({
    queryKey: ["stats", "overview", userId],

    enabled: Boolean(userId) && (role === "admin" || role === "volunteer"),

    staleTime: 0,
    queryFn: () => apiFetch<ApiResponse<Overview>>("/stats/overview"),
  });
}
