"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { HandCoins, HeartHandshake, ReceiptText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import StatCard from "@/components/dashboard/stat-card";
import { RequestsTableSkeleton } from "@/components/donation/requests-table";
import SectionHeading from "@/components/landing/section-heading";
import Pagination from "@/components/shared/pagination";
import { useFunds } from "@/hooks/use-funds";
import { useConfirmPayment } from "@/hooks/use-funding-mutations";
import { getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatCurrency, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import FundsTable from "./funds-table";
import GiveFundDialog from "./give-fund-dialog";
import PaymentBanner, { type PaymentBannerState } from "./payment-banner";

const PAGE_SIZE = 10;

export default function FundingView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { data: session } = authClient.useSession();
  const isBlocked = session?.user.status === "blocked";

  // URL থেকে পড়া মান যাচাই করে নেওয়া হয়
  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;
  const sessionId = searchParams.get("session_id");
  const canceled = searchParams.get("canceled") === "1";

  const [dialogOpen, setDialogOpen] = useState(false);
  const [banner, setBanner] = useState<PaymentBannerState | null>(null);
  const confirmedRef = useRef<string | null>(null);
  const { mutateAsync: confirmPayment } = useConfirmPayment();

  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    useFunds({
      page,
      limit: PAGE_SIZE,
    });

  const items = data?.data ?? [];
  const meta = data?.meta;

  const buildUrl = useCallback(
    (nextPage: number) =>
      nextPage > 1 ? `${pathname}?page=${nextPage}` : pathname,
    [pathname],
  );

  const runConfirm = useCallback(
    async (id: string) => {
      setBanner({ kind: "confirming" });
      try {
        const res = await confirmPayment(id);
        const { status, funding } = res.data;
        if (status === "paid")
          setBanner({ kind: "paid", amount: funding?.amount });
        else setBanner({ kind: status });
      } catch (err) {
        setBanner({
          kind: "error",
          message: getErrorMessage(err, "Could not verify your payment"),
          sessionId: id,
        });
      }
    },
    [confirmPayment],
  );

  // Stripe থেকে ফেরার পর: URL পরিষ্কার করে, session_id থাকলে একবারই confirm চালায়
  useEffect(() => {
    if (canceled) {
      setBanner({ kind: "canceled" });
      router.replace(buildUrl(page), { scroll: false });
      return;
    }

    if (!sessionId) return;

    router.replace(buildUrl(page), { scroll: false });

    if (sessionId.startsWith("cs_") && confirmedRef.current !== sessionId) {
      confirmedRef.current = sessionId;
      void runConfirm(sessionId);
    }
  }, [canceled, sessionId, page, router, buildUrl, runConfirm]);

  // পেজ নম্বর শেষ পেজের চেয়ে বড় হলে শেষ পেজে নিয়ে যায়
  useEffect(() => {
    if (isPlaceholderData || !meta || page <= meta.totalPages) return;
    router.replace(buildUrl(meta.totalPages), { scroll: false });
  }, [isPlaceholderData, meta, page, router, buildUrl]);

  const goToPage = (nextPage: number) => {
    router.push(buildUrl(nextPage), { scroll: false });
    document
      .getElementById("contributions")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const from = meta ? (meta.page - 1) * meta.limit + 1 : 0;
  const to = meta ? Math.min(meta.page * meta.limit, meta.total) : 0;
  const isEmpty = !isPending && !isError && items.length === 0;

  return (
    <main className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeading
        eyebrow="Funding"
        title="Support Dhomoni's mission"
        description="Every contribution helps us reach more donors and support more people in need."
      />

      <div className="flex flex-col items-center gap-3">
        <Button
          size="lg"
          disabled={isBlocked}
          onClick={() => setDialogOpen(true)}
          className="h-12 px-8 text-base"
        >
          <HeartHandshake className="size-5" />
          Give fund
        </Button>
        {isBlocked && (
          <p className="text-sm text-destructive">
            Your account is blocked, so you cannot give funds right now.
          </p>
        )}
      </div>

      {banner && (
        <PaymentBanner
          state={banner}
          onDismiss={() => setBanner(null)}
          onRetry={(id) => void runConfirm(id)}
        />
      )}

      <section
        aria-label="Funding summary"
        className="grid gap-4 sm:grid-cols-2"
      >
        <StatCard
          icon={HandCoins}
          tone="accent"
          title="Total raised"
          loading={isPending}
          value={meta ? formatCurrency(meta.totalAmount) : undefined}
          hint="From all supporters"
        />
        <StatCard
          icon={ReceiptText}
          tone="primary"
          title="Contributions"
          loading={isPending}
          value={meta ? formatNumber(meta.total) : undefined}
          hint="Payments received"
        />
      </section>

      <Card id="contributions" className="scroll-mt-24">
        <CardContent className="space-y-4 py-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl">All contributions</h2>
            {meta && meta.total > 0 && (
              <p className="text-sm text-muted-foreground">
                Showing {from}–{to} of {meta.total}
              </p>
            )}
          </div>

          {isPending && <RequestsTableSkeleton rows={5} />}

          {isError && (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <p className="text-destructive">{getErrorMessage(error)}</p>
              <Button variant="outline" onClick={() => refetch()}>
                Try again
              </Button>
            </div>
          )}

          {isEmpty && (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <HandCoins className="size-10 text-muted-foreground" />
              <p className="text-muted-foreground">
                No contributions yet. Be the first to give fund!
              </p>
            </div>
          )}

          {!isPending && !isError && items.length > 0 && (
            <div
              className={cn(
                "transition-opacity",
                isPlaceholderData && "opacity-60",
              )}
            >
              <FundsTable items={items} />
            </div>
          )}

          {meta && (
            <Pagination
              page={meta.page}
              totalPages={meta.totalPages}
              onPageChange={goToPage}
              disabled={isPlaceholderData}
            />
          )}
        </CardContent>
      </Card>

      <GiveFundDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </main>
  );
}
