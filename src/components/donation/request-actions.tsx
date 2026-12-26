"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Eye, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/shared/confirm-dialog";
import {
  useDeleteRequest,
  useUpdateRequestStatus,
} from "@/hooks/use-request-mutations";
import { getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import {
  canChangeRequestStatus,
  canManageRequest,
  toActor,
} from "@/lib/permissions";
import type { DonationRequest } from "@/lib/types";
import { cn } from "@/lib/utils";

type DialogKind = "delete" | "done" | "canceled";

const getDialogConfig = (kind: DialogKind, name: string) => {
  switch (kind) {
    case "delete":
      return {
        title: "Delete this request?",
        description: `The request for ${name} will be permanently deleted. This cannot be undone.`,
        confirmLabel: "Delete",
        destructive: true,
      };
    case "done":
      return {
        title: "Mark as done?",
        description: `Confirm that ${name} received the blood donation. The status cannot be changed afterwards.`,
        confirmLabel: "Mark as done",
        destructive: false,
      };
    case "canceled":
      return {
        title: "Cancel this request?",
        description: `The request for ${name} will be marked as canceled. This cannot be undone.`,
        confirmLabel: "Cancel request",
        destructive: true,
      };
  }
};

export default function RequestActions({
  request,
}: {
  request: DonationRequest;
}) {
  const { data: session } = authClient.useSession();
  const deleteMutation = useDeleteRequest();
  const statusMutation = useUpdateRequestStatus();

  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<DialogKind>("delete");

  const user = session?.user;
  const actor = user ? toActor(user) : null;
  const isBlocked = user?.status === "blocked";

  const showManage = actor ? canManageRequest(actor, request) : false;
  const showStatus = actor ? canChangeRequestStatus(actor, request) : false;
  const pending = deleteMutation.isPending || statusMutation.isPending;

  const openDialog = (next: DialogKind) => {
    setKind(next);
    setOpen(true);
  };

  const handleConfirm = async () => {
    try {
      if (kind === "delete") {
        await deleteMutation.mutateAsync(request.id);
        toast.success("Donation request deleted");
      } else {
        await statusMutation.mutateAsync({ id: request.id, status: kind });
        toast.success(kind === "done" ? "Marked as done" : "Request canceled");
      }
      setOpen(false);
    } catch (err) {
      toast.error(getErrorMessage(err, "Action failed"));
    }
  };

  const blockedHint = isBlocked ? "Your account is blocked" : undefined;

  return (
    <>
      <div className="flex items-center justify-end gap-1">
        {showStatus && (
          <>
            <Button
              size="sm"
              disabled={isBlocked}
              title={blockedHint}
              onClick={() => openDialog("done")}
              className="h-8 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Check className="size-4" />
              Done
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={isBlocked}
              title={blockedHint}
              onClick={() => openDialog("canceled")}
              className="h-8 text-destructive hover:text-destructive"
            >
              <X className="size-4" />
              Cancel
            </Button>
          </>
        )}

        <Link
          href={`/donation-requests/${request.id}`}
          aria-label="View details"
          title="View details"
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "size-8",
          )}
        >
          <Eye className="size-4" />
        </Link>

        {showManage &&
          (isBlocked ? (
            <Button
              variant="ghost"
              size="icon"
              disabled
              aria-label="Edit"
              title={blockedHint}
              className="size-8"
            >
              <Pencil className="size-4" />
            </Button>
          ) : (
            <Link
              href={`/dashboard/edit-donation-request/${request.id}`}
              aria-label="Edit request"
              title="Edit request"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "size-8",
              )}
            >
              <Pencil className="size-4" />
            </Link>
          ))}

        {showManage && (
          <Button
            variant="ghost"
            size="icon"
            disabled={isBlocked}
            aria-label="Delete request"
            title={blockedHint ?? "Delete request"}
            onClick={() => openDialog("delete")}
            className="size-8 text-destructive hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        )}
      </div>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        pending={pending}
        onConfirm={handleConfirm}
        {...getDialogConfig(kind, request.recipientName)}
      />
    </>
  );
}
