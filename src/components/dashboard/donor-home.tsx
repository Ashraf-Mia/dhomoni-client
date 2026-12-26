"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import RequestsTable, {
  RequestsTableSkeleton,
} from "@/components/donation/requests-table";
import { useMyRequests } from "@/hooks/use-my-requests";
import { getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import WelcomeBanner from "./welcome-banner";
import RequestActions from "../donation/request-actions";

export default function DonorHome() {
  const { data: session } = authClient.useSession();
  const { data, isPending, isError, error, refetch } = useMyRequests({
    limit: 3,
  });

  const requests = data?.data ?? [];
  // একটাও রিকোয়েস্ট না থাকলে পুরো সেকশন লুকানো থাকবে
  const showSection = isPending || isError || requests.length > 0;

  return (
    <div className="space-y-6">
      <WelcomeBanner
        name={session?.user.name}
        description="Thank you for being a part of Dhomoni. Every donation can save a life."
        action={
          <Link
            href="/dashboard/create-donation-request"
            className={buttonVariants({ variant: "secondary" })}
          >
            <Plus className="size-4" />
            New request
          </Link>
        }
      />

      {showSection && (
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-xl">
              My recent donation requests
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isPending && <RequestsTableSkeleton />}

            {isError && (
              <div className="flex flex-col items-center gap-3 py-8 text-center">
                <p className="text-destructive">{getErrorMessage(error)}</p>
                <Button variant="outline" onClick={() => refetch()}>
                  Try again
                </Button>
              </div>
            )}

            {!isPending && !isError && (
              <>
                <RequestsTable
                  requests={requests}
                  renderActions={(request) => (
                    <RequestActions request={request} />
                  )}
                />
                <div className="flex justify-end">
                  <Link
                    href="/dashboard/my-donation-requests"
                    className={buttonVariants({ variant: "outline" })}
                  >
                    View my all requests
                  </Link>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
