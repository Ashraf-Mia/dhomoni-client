"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Droplet, Menu, ShieldAlert } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { authClient } from "@/lib/auth-client";
import SidebarContent from "./sidebar-content";
import { cn } from "cn";

export default function DashboardShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const isBlocked = session?.user.status === "blocked";

  return (
    <div className="min-h-screen bg-background lg:pl-64">
      {/* ডেস্কটপ সাইডবার */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        <SidebarContent />
      </aside>

      {/* মোবাইল/ট্যাবলেট টপ বার + ড্রয়ার  */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Open menu"
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-72 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground [&>button]:text-sidebar-foreground"
          >
            <SheetTitle className="sr-only">Navigation menu</SheetTitle>
            <SheetDescription className="sr-only">
              Dashboard navigation links
            </SheetDescription>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>

        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-lg font-semibold"
        >
          <Droplet className="size-5 fill-primary text-primary" />
          Dhomoni
        </Link>
      </header>

      <main className="p-4 sm:p-6 lg:p-8">
        {isBlocked && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
          >
            <ShieldAlert className="mt-0.5 size-4 shrink-0" />
            <p>
              Your account has been blocked. You can view information, but you
              cannot create requests or donate until an admin unblocks you.
            </p>
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
