"use client";

import { useEffect, useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import FieldError from "@/components/shared/field-error";
import { useStartCheckout } from "@/hooks/use-funding-mutations";
import { getErrorMessage } from "@/lib/api";
import { hardRedirect } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const QUICK_AMOUNTS = [5, 10, 25, 50];
const MIN_AMOUNT = 1;
const MAX_AMOUNT = 10000;

// সার্ভারের দেওয়া লিংক Stripe-এর না হলে রিডাইরেক্ট করা হয় না
const isStripeUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.endsWith("stripe.com");
  } catch {
    return false;
  }
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function GiveFundDialog({ open, onOpenChange }: Props) {
  const startCheckout = useStartCheckout();
  const [amountText, setAmountText] = useState("10");
  const [error, setError] = useState("");
  const [redirecting, setRedirecting] = useState(false);

  const busy = startCheckout.isPending || redirecting;

  // Stripe থেকে Back চাপলে ব্রাউজার পুরোনো অবস্থায় পেজ ফেরত দেয়, তখন বাটন আটকে থাকে
  useEffect(() => {
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) setRedirecting(false);
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  const validate = (): string => {
    if (!amountText) return "Enter an amount";
    const amount = Number(amountText);
    if (amount < MIN_AMOUNT) return `Minimum amount is $${MIN_AMOUNT}`;
    if (amount > MAX_AMOUNT)
      return `Maximum amount is $${MAX_AMOUNT.toLocaleString("en-US")}`;
    return "";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = validate();
    if (message) {
      setError(message);
      return;
    }

    try {
      const res = await startCheckout.mutateAsync(Number(amountText));
      const url = res.data.url;
      if (!isStripeUrl(url))
        throw new Error("Unexpected payment link received");

      setRedirecting(true);
      await hardRedirect(url);
    } catch (err) {
      setRedirecting(false);
      toast.error(getErrorMessage(err, "Could not start the payment"));
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (busy) return;
        if (!next) setError("");
        onOpenChange(next);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Give fund</DialogTitle>
          <DialogDescription>
            Your contribution helps Dhomoni keep connecting donors with people
            in need. You will be taken to Stripe&apos;s secure checkout, and
            Dhomoni never sees your card details.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="space-y-3">
            <p className="text-sm font-medium">Choose an amount</p>
            <div className="grid grid-cols-4 gap-2">
              {QUICK_AMOUNTS.map((value) => (
                <button
                  key={value}
                  type="button"
                  disabled={busy}
                  aria-pressed={amountText === String(value)}
                  onClick={() => {
                    setAmountText(String(value));
                    setError("");
                  }}
                  className={cn(
                    "h-11 rounded-lg border text-sm font-semibold transition-colors disabled:opacity-50",
                    amountText === String(value)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background hover:border-primary/50 hover:text-primary",
                  )}
                >
                  ${value}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fund-amount">Or enter your own amount (USD)</Label>
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground"
              >
                $
              </span>
              <Input
                id="fund-amount"
                inputMode="numeric"
                autoComplete="off"
                placeholder="10"
                disabled={busy}
                value={amountText}
                onChange={(e) => {
                  // শুধু সংখ্যা, সর্বোচ্চ ৫ অঙ্ক
                  setAmountText(e.target.value.replace(/\D/g, "").slice(0, 5));
                  setError("");
                }}
                className="pl-7"
              />
            </div>
            <FieldError message={error} />
          </div>

          <p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Test mode:</span>{" "}
            use card <span className="font-mono">4242 4242 4242 4242</span> with
            any future expiry date and any CVC. No real money is charged.
          </p>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={busy}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Lock className="size-4" />
              )}
              {redirecting
                ? "Redirecting..."
                : busy
                  ? "Please wait..."
                  : "Continue to payment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
