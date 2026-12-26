"use client";

import { useState } from "react";
import {
  Ban,
  HeartHandshake,
  MoreVertical,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";

import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ConfirmDialog from "@/components/shared/confirm-dialog";
import {
  useUpdateUserRole,
  useUpdateUserStatus,
} from "@/hooks/use-user-mutations";
import { getErrorMessage } from "@/lib/api";
import type { Profile } from "@/lib/types";
import { cn } from "@/lib/utils";

type Kind = "block" | "unblock" | "volunteer" | "admin";

const getDialogConfig = (kind: Kind, name: string) => {
  switch (kind) {
    case "block":
      return {
        title: `Block ${name}?`,
        description:
          "They can still log in, but cannot create requests or donate until you unblock them.",
        confirmLabel: "Block user",
        destructive: true,
      };
    case "unblock":
      return {
        title: `Unblock ${name}?`,
        description: "They will be able to create requests and donate again.",
        confirmLabel: "Unblock user",
        destructive: false,
      };
    case "volunteer":
      return {
        title: `Make ${name} a volunteer?`,
        description:
          "Volunteers can view all donation requests and update their status. There is no option to revert this from the dashboard.",
        confirmLabel: "Make volunteer",
        destructive: false,
      };
    case "admin":
      return {
        title: `Make ${name} an admin?`,
        description:
          "Admins have full access to users, donation requests and funding. There is no option to revert this from the dashboard.",
        confirmLabel: "Make admin",
        destructive: false,
      };
  }
};

const successMessages: Record<Kind, string> = {
  block: "User blocked",
  unblock: "User unblocked",
  volunteer: "User is now a volunteer",
  admin: "User is now an admin",
};

export default function UserActions({ user }: { user: Profile }) {
  const statusMutation = useUpdateUserStatus();
  const roleMutation = useUpdateUserRole();

  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<Kind>("block");

  const pending = statusMutation.isPending || roleMutation.isPending;

  const openDialog = (next: Kind) => {
    console.log("[UserActions] menu item clicked:", next); // সাময়িক
    setKind(next);
    setOpen(true);
  };

  const handleConfirm = async () => {
    console.log("[UserActions] confirm clicked:", kind, user.id); // সাময়িক
    try {
      if (kind === "block") {
        await statusMutation.mutateAsync({ id: user.id, status: "blocked" });
      } else if (kind === "unblock") {
        await statusMutation.mutateAsync({ id: user.id, status: "active" });
      } else if (kind === "volunteer") {
        await roleMutation.mutateAsync({ id: user.id, role: "volunteer" });
      } else {
        await roleMutation.mutateAsync({ id: user.id, role: "admin" });
      }
      toast.success(successMessages[kind]);
      setOpen(false);
    } catch (err) {
      toast.error(getErrorMessage(err, "Action failed"));
    }
  };

  const canMakeVolunteer = user.role === "donor";
  const canMakeAdmin = user.role === "donor" || user.role === "volunteer";

  return (
    <>
      {/* modal={false}: ড্রপডাউন থেকে মডাল খুললে পেজ আটকে যাওয়া আটকায় */}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          aria-label={`Actions for ${user.name}`}
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "size-8",
          )}
        >
          <MoreVertical className="size-4" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-48">
          {user.status === "active" ? (
            <DropdownMenuItem
              onClick={() => openDialog("block")}
              className="text-destructive focus:text-destructive"
            >
              <Ban className="size-4" />
              Block
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem onClick={() => openDialog("unblock")}>
              <UserCheck className="size-4" />
              Unblock
            </DropdownMenuItem>
          )}

          {(canMakeVolunteer || canMakeAdmin) && <DropdownMenuSeparator />}

          {canMakeVolunteer && (
            <DropdownMenuItem onClick={() => openDialog("volunteer")}>
              <HeartHandshake className="size-4" />
              Make volunteer
            </DropdownMenuItem>
          )}
          {canMakeAdmin && (
            <DropdownMenuItem onClick={() => openDialog("admin")}>
              <ShieldCheck className="size-4" />
              Make admin
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        pending={pending}
        onConfirm={handleConfirm}
        {...getDialogConfig(kind, user.name)}
      />
    </>
  );
}
