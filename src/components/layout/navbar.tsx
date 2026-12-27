"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Menu } from "lucide-react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { signOutUser } from "@/lib/auth-actions";
import { authClient } from "@/lib/auth-client";
import { getInitials } from "@/lib/format";
import { cn } from "@/lib/utils";
import Logo from "./logo";

type NavLink = { label: string; href: string };

const publicLinks: NavLink[] = [
  { label: "Donation Requests", href: "/donation-requests" },
];
const privateLinks: NavLink[] = [{ label: "Funding", href: "/funding" }];

type NavUser = {
  name: string;
  email: string;
  image?: string | null;
  role?: string | null;
};

const isActive = (href: string, pathname: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

function UserAvatar({
  user,
  className,
}: {
  user: NavUser;
  className?: string;
}) {
  return (
    <Avatar className={className}>
      <AvatarImage src={user.image ?? undefined} alt={user.name} />
      <AvatarFallback className="bg-primary/10 text-sm font-medium text-primary">
        {getInitials(user.name)}
      </AvatarFallback>
    </Avatar>
  );
}

function UserMenu({ user, onLogout }: { user: NavUser; onLogout: () => void }) {
  const router = useRouter();

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label="Open user menu"
        className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <UserAvatar user={user} className="size-9 border" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60">
        <div className="space-y-0.5 px-2 py-2">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          <p className="pt-1 text-xs font-medium capitalize text-primary">
            {user.role ?? "donor"}
          </p>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={() => router.push("/dashboard")}>
          <LayoutDashboard className="size-4" />
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={onLogout}
          className="text-destructive focus:text-destructive"
        >
          <LogOut className="size-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);

  const user = session?.user;
  const links = user ? [...publicLinks, ...privateLinks] : publicLinks;

  const handleLogout = async () => {
    try {
      await signOutUser();
      setOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Could not log out. Please try again.");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = isActive(link.href, pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-muted hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* ডেস্কটপ: সেশন লোড হওয়া পর্যন্ত স্কেলেটন, যাতে করে রিলোডে "Login" না ঝলকায় */}
          <div className="hidden md:block">
            {isPending ? (
              <Skeleton className="size-9 rounded-full" />
            ) : user ? (
              <UserMenu user={user} onLogout={handleLogout} />
            ) : (
              <Link href="/login" className={buttonVariants()}>
                Login
              </Link>
            )}
          </div>

          {/* মোবাইল ও ট্যাবলেট */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "md:hidden",
              )}
            >
              <Menu className="size-5" />
            </SheetTrigger>

            <SheetContent side="right" className="w-72">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">
                Site navigation links
              </SheetDescription>

              <div className="flex h-full flex-col gap-6 p-6">
                <Logo />

                <nav aria-label="Mobile" className="flex flex-col gap-1">
                  {links.map((link) => {
                    const active = isActive(link.href, pathname);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "rounded-md px-3 py-2.5 text-base font-medium transition-colors",
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-foreground/80 hover:bg-muted",
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-auto space-y-3 border-t pt-5">
                  {isPending ? (
                    <Skeleton className="h-10 w-full" />
                  ) : user ? (
                    <>
                      <div className="flex items-center gap-3">
                        <UserAvatar user={user} className="size-10 border" />
                        <div className="min-w-0">
                          <p className="truncate font-medium">{user.name}</p>
                          <p className="truncate text-sm text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <Link
                        href="/dashboard"
                        onClick={() => setOpen(false)}
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "w-full justify-start",
                        )}
                      >
                        <LayoutDashboard className="size-4" />
                        Dashboard
                      </Link>
                      <Button
                        variant="ghost"
                        onClick={handleLogout}
                        className="w-full justify-start text-destructive hover:text-destructive"
                      >
                        <LogOut className="size-4" />
                        Logout
                      </Button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className={cn(buttonVariants(), "w-full")}
                    >
                      Login
                    </Link>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
