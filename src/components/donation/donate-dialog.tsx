"use client";

import { Loader2, TriangleAlert } from "lucide-react";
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
import { useDonateToRequest } from "@/hooks/use-request-mutations";
import { ApiError, getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { isCompatible } from "@/lib/blood";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationRequest } from "@/lib/types";

type Props = {
  request: DonationRequest;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function DonateDialog({ request, open, onOpenChange }: Props) {
  const { data: session } = authClient.useSession();
  const mutation = useDonateToRequest();
  const user = session?.user;

  const mismatch =
    Boolean(user?.bloodGroup) &&
    !isCompatible(user!.bloodGroup, request.bloodGroup);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync(request.id);
      toast.success("Thank you! You are now the donor for this request.");
      onOpenChange(false);
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not confirm your donation"));

      if (
        err instanceof ApiError &&
        (err.status === 409 || err.status === 403)
      ) {
        onOpenChange(false);
      }
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!mutation.isPending) onOpenChange(next);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Confirm your donation</DialogTitle>
          <DialogDescription>
            You are offering to donate {request.bloodGroup} blood for{" "}
            {request.recipientName} at {request.hospitalName} on{" "}
            {formatDate(request.donationDate)} at{" "}
            {formatTime(request.donationTime)}. Your name and email will be
            shared with the requester.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="donor-name">Donor name</Label>
            <Input id="donor-name" value={user?.name ?? ""} readOnly disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="donor-email">Donor email</Label>
            <Input
              id="donor-email"
              value={user?.email ?? ""}
              readOnly
              disabled
            />
          </div>

          {mismatch && (
            <div
              role="note"
              className="flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900"
            >
              <TriangleAlert className="mt-0.5 size-4 shrink-0" />
              <p>
                Your blood group is {user?.bloodGroup}, which may not match{" "}
                {request.bloodGroup} on standard compatibility charts. Please
                check with the hospital before donating.
              </p>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={mutation.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending && (
                <Loader2 className="size-4 animate-spin" />
              )}
              {mutation.isPending ? "Confirming..." : "Confirm donation"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
