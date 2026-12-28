"use client";

import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

export type PaymentBannerState =
  | { kind: "confirming" }
  | { kind: "paid"; amount?: number }
  | { kind: "unpaid" }
  | { kind: "expired" }
  | { kind: "canceled" }
  | { kind: "error"; message: string; sessionId: string };

type Props = {
  state: PaymentBannerState;
  onDismiss: () => void;
  onRetry: (sessionId: string) => void;
};

type Tone = "success" | "info" | "warning" | "error";

const toneClasses: Record<Tone, string> = {
  success: "border-teal-200 bg-teal-50 text-teal-900",
  info: "border-sky-200 bg-sky-50 text-sky-900",
  warning: "border-amber-300 bg-amber-50 text-amber-900",
  error: "border-destructive/30 bg-destructive/10 text-destructive",
};

const describe = (
  state: PaymentBannerState,
): { tone: Tone; icon: ReactNode; title: string; text?: string } => {
  switch (state.kind) {
    case "confirming":
      return {
        tone: "info",
        icon: <Loader2 className="size-5 animate-spin" />,
        title: "Confirming your payment...",
        text: "Please wait a moment, this only takes a few seconds.",
      };
    case "paid":
      return {
        tone: "success",
        icon: <CheckCircle2 className="size-5" />,
        title: state.amount
          ? `Thank you! Your ${formatCurrency(state.amount)} donation was received.`
          : "Thank you! Your donation was received.",
        text: "Your contribution now appears in the list below.",
      };
    case "unpaid":
      return {
        tone: "warning",
        icon: <Info className="size-5" />,
        title: "No payment was completed.",
        text: "You have not been charged. You can start again any time.",
      };
    case "expired":
      return {
        tone: "warning",
        icon: <Info className="size-5" />,
        title: "This payment session has expired.",
        text: "You have not been charged. Please start a new payment.",
      };
    case "canceled":
      return {
        tone: "info",
        icon: <Info className="size-5" />,
        title: "Payment canceled.",
        text: "No money was taken from your account.",
      };
    case "error":
      return {
        tone: "error",
        icon: <AlertCircle className="size-5" />,
        title: "We could not verify your payment.",
        text: `${state.message}. If you were charged, your contribution will still appear in the list shortly.`,
      };
  }
};

export default function PaymentBanner({ state, onDismiss, onRetry }: Props) {
  const { tone, icon, title, text } = describe(state);

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live="polite"
      className={cn(
        "flex items-start gap-3 rounded-xl border p-4",
        toneClasses[tone],
      )}
    >
      <span className="mt-0.5 shrink-0">{icon}</span>

      <div className="min-w-0 flex-1 space-y-1">
        <p className="font-medium">{title}</p>
        {text && <p className="text-sm opacity-90">{text}</p>}
        {state.kind === "error" && (
          <Button
            size="sm"
            variant="outline"
            className="mt-2 border-current bg-transparent"
            onClick={() => onRetry(state.sessionId)}
          >
            Try again
          </Button>
        )}
      </div>

      {state.kind !== "confirming" && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="size-8 shrink-0 hover:bg-black/5"
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}
