"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Droplet, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/lib/auth-client";
import { signOutUser } from "@/lib/auth-actions";
import type { Role } from "@/lib/constants";
import SidebarNav from "./sidebar-nav";

const initials = (name?: string) =>
  name
    ?.split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("") || "U";

export default function SidebarContent({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const role = (user?.role ?? "donor") as Role;

  const handleLogout = async () => {
    await signOutUser();
    router.replace("/login");
  };

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 shrink-0 items-center px-5">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2 font-heading text-xl font-semibold"
        >
          <Droplet className="size-5 fill-sidebar-primary text-sidebar-primary" />
          Dhomoni
        </Link>
      </div>

      <Separator className="bg-sidebar-border" />

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <SidebarNav role={role} onNavigate={onNavigate} />
      </div>

      <Separator className="bg-sidebar-border" />

      <div className="space-y-3 p-4">
        <div className="flex items-center gap-3">
          <Avatar className="size-10">
            <AvatarImage
              src={user?.image ?? undefined}
              alt={user?.name ?? "User"}
            />
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground">
              {initials(user?.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user?.name}</p>
            <p className="text-xs capitalize text-sidebar-foreground/60">
              {role}
            </p>
          </div>
        </div>

        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full justify-start gap-3 text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <LogOut className="size-4" />
          Log out
        </Button>
      </div>
    </div>
  );
}
