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
    // শুধু অ্যাডমিন ও ভলান্টিয়ার, সার্ভারও অন্যদের আটকায়
    enabled: Boolean(userId) && (role === "admin" || role === "volunteer"),
    // হোমে ঢুকলেই তাজা সংখ্যা আনবে
    staleTime: 0,
    queryFn: () => apiFetch<ApiResponse<Overview>>("/stats/overview"),
  });
}
