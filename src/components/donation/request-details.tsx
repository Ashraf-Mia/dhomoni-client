"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import StateMessage from "@/components/shared/state-message";
import { useRequest } from "@/hooks/use-request";
import { ApiError, getErrorMessage } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/format";
import StatusBadge from "./status-badge";
import DonateSection from "./donate-section";

function DetailItem({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}

export default function RequestDetails({ id }: { id: string }) {
  const router = useRouter();
  const { data, isPending, isError, error, refetch } = useRequest(id);

  const back = (
    <Button variant="ghost" onClick={() => router.back()} className="-ml-3">
      <ArrowLeft className="size-4" />
      Back
    </Button>
  );

  if (isPending) {
    return (
      <div className="space-y-4">
        {back}
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (isError) {
    const notFound =
      error instanceof ApiError &&
      (error.status === 404 || error.status === 400);
    return (
      <div className="space-y-4">
        {back}
        <StateMessage
          title={notFound ? "Request not found" : "Something went wrong"}
          description={
            notFound
              ? "This donation request does not exist or was deleted."
              : getErrorMessage(error)
          }
        >
          {!notFound && (
            <Button variant="outline" onClick={() => refetch()}>
              Try again
            </Button>
          )}
        </StateMessage>
      </div>
    );
  }

  const request = data.data;

  return (
    <div className="space-y-4">
      {back}

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl">
              Blood needed for {request.recipientName}
            </h1>
            <StatusBadge status={request.status} />
          </div>
          <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <span className="font-heading text-2xl font-bold leading-none">
              {request.bloodGroup}
            </span>
          </div>
        </CardHeader>

        <CardContent className="space-y-8">
          <dl className="grid gap-6 sm:grid-cols-2">
            <DetailItem label="Recipient name">
              {request.recipientName}
            </DetailItem>
            <DetailItem label="Blood group">{request.bloodGroup}</DetailItem>
            <DetailItem label="Recipient location">
              {request.recipientUpazila}, {request.recipientDistrict}
            </DetailItem>
            <DetailItem label="Hospital">{request.hospitalName}</DetailItem>
            <DetailItem label="Full address">{request.fullAddress}</DetailItem>
            <DetailItem label="Donation date">
              {formatDate(request.donationDate)}
            </DetailItem>
            <DetailItem label="Donation time">
              {formatTime(request.donationTime)}
            </DetailItem>
            <DetailItem label="Requested by">
              {request.requesterName}
              <span className="block text-sm font-normal text-muted-foreground">
                {request.requesterEmail}
              </span>
            </DetailItem>
          </dl>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Request message</p>
            <p className="whitespace-pre-line rounded-lg bg-muted p-4">
              {request.requestMessage}
            </p>
          </div>

          {(request.status === "inprogress" || request.status === "done") &&
            request.donor && (
              <div className="rounded-lg border border-accent/30 bg-accent/10 p-4">
                <p className="text-sm text-muted-foreground">Donor</p>
                <p className="font-medium">{request.donor.name}</p>
                <p className="text-sm text-muted-foreground">
                  {request.donor.email}
                </p>
              </div>
            )}

          <DonateSection request={request} />
        </CardContent>
      </Card>
    </div>
  );
}
