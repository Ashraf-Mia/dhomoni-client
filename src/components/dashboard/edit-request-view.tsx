"use client";

import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { buttonVariants } from "@/components/ui/button";
import StateMessage from "@/components/shared/state-message";
import RequestForm from "@/components/dashboard/request-form";
import { useRequest } from "@/hooks/use-request";
import { ApiError, getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { canManageRequest, toActor } from "@/lib/permissions";

export default function EditRequestView({ id }: { id: string }) {
  const { data: session } = authClient.useSession();
  const { data, isPending, isError, error } = useRequest(id);

  if (isPending) {
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (isError) {
    const notFound =
      error instanceof ApiError &&
      (error.status === 404 || error.status === 400);
    return (
      <StateMessage
        title={notFound ? "Request not found" : "Something went wrong"}
        description={
          notFound
            ? "This donation request does not exist or was deleted."
            : getErrorMessage(error)
        }
      >
        <Link
          href="/dashboard"
          className={buttonVariants({ variant: "outline" })}
        >
          Back to dashboard
        </Link>
      </StateMessage>
    );
  }

  const request = data.data;
  const user = session?.user;

  if (!user || !canManageRequest(toActor(user), request)) {
    return (
      <StateMessage
        title="403 Forbidden"
        description="You don't have permission to edit this donation request."
      >
        <Link
          href="/dashboard"
          className={buttonVariants({ variant: "outline" })}
        >
          Back to dashboard
        </Link>
      </StateMessage>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl">Edit Donation Request</h1>
        <p className="text-muted-foreground">
          Update the details for {request.recipientName}.
        </p>
      </div>
      <RequestForm key={request.id} request={request} />
    </div>
  );
}
