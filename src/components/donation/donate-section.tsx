"use client";

import { useState, type ReactNode } from "react";
import { HeartHandshake } from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import type { DonationRequest } from "@/lib/types";
import { cn } from "@/lib/utils";
import DonateDialog from "./donate-dialog";

function Note({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: "muted" | "destructive";
}) {
  return (
    <p
      className={cn(
        "rounded-lg p-4 text-sm",
        tone === "destructive"
          ? "border border-destructive/30 bg-destructive/10 text-destructive"
          : "bg-muted text-muted-foreground",
      )}
    >
      {children}
    </p>
  );
}

export default function DonateSection({
  request,
}: {
  request: DonationRequest;
}) {
  const { data: session } = authClient.useSession();
  const [open, setOpen] = useState(false);

  const user = session?.user;
  if (!user) return null;

  const isOwner = request.requesterId === user.id;
  const isBlocked = user.status === "blocked";

  if (request.status === "pending") {
    if (isOwner) {
      return (
        <Note>
          This is your own request. Once a donor accepts it, their details will
          appear here.
        </Note>
      );
    }

    return (
      <div className="space-y-3 border-t pt-6">
        {isBlocked && (
          <Note tone="destructive">
            Your account is blocked, so you cannot donate right now.
          </Note>
        )}
        <Button
          size="lg"
          disabled={isBlocked}
          onClick={() => setOpen(true)}
          className="w-full sm:w-auto"
        >
          <HeartHandshake className="size-4" />
          Donate
        </Button>
        <DonateDialog request={request} open={open} onOpenChange={setOpen} />
      </div>
    );
  }

  if (request.status === "inprogress") {
    return <Note>A donor has accepted this request and is on the way.</Note>;
  }

  return (
    <Note>
      This request is {request.status === "done" ? "completed" : "canceled"} and
      no longer needs donors.
    </Note>
  );
}
