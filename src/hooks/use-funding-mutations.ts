"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import type { ApiResponse, ConfirmResult } from "@/lib/types";

export function useStartCheckout() {
  return useMutation({
    mutationFn: (amount: number) =>
      apiFetch<ApiResponse<{ url: string }>>("/funding/checkout", {
        method: "POST",
        body: JSON.stringify({ amount }),
      }),
  });
}

export function useConfirmPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (sessionId: string) =>
      apiFetch<ApiResponse<ConfirmResult>>("/funding/confirm", {
        method: "POST",
        body: JSON.stringify({ sessionId }),
      }),
    // ফান্ডের তালিকা আর ড্যাশবোর্ডের "Total funding" দুটোই ফ্রেশ হয়
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["funding"] }),
        queryClient.invalidateQueries({ queryKey: ["stats"] }),
      ]),
  });
}
