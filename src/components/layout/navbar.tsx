"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Droplet,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { signOutUser } from "@/lib/auth-actions";

// Make initials from a name, for example "Ashraf Mia" -> "AM"
const getInitials = (name?: string) =>
  name
    ?.split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("") || "U";

// Desktop navigation link style
const navLinkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

// Mobile navigation link style
const mobileLinkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

// Avatar dropdown shown after login
function UserMenu({
  name,
  email,
  image,
}: {
  name?: string;
  email?: string;
  image?: string | null;
}) {
  const router = useRouter();

  // Sign out and send the user to the login page
  const handleLogout = async () => {
    await signOutUser();
    router.replace("/login");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open user menu"
        className="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Avatar size="lg">
          <AvatarImage src={image ?? undefined} alt={name ?? "User"} />
          <AvatarFallback className="bg-primary/10 text-primary">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-1.5">
            <p className="truncate text-sm font-medium text-foreground">
              {name}
            </p>
            {email && (
              <p className="truncate text-xs font-normal">{email}</p>
            )}
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem render={<Link href="/dashboard" />}>
          <LayoutDashboard className="size-4" />
          Dashboard
        </DropdownMenuItem>

        <DropdownMenuItem variant="destructive" onClick={handleLogout}>
          <LogOut className="size-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Session tells us if someone is logged in
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 font-heading text-2xl font-semibold text-foreground"
        >
          <Droplet className="size-6 fill-primary text-primary" />
          Dhomoni
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex">
          <Link href="/donation-requests" className={navLinkClass}>
            Donation Requests
          </Link>

          {/* Funding is only shown after login */}
          {user && (
            <Link href="/funding" className={navLinkClass}>
              Funding
            </Link>
          )}
        </nav>

        {/* Right side: login button or avatar, plus mobile menu button */}
        <div className="flex items-center gap-2">
          {isPending ? (
            <div className="size-10 animate-pulse rounded-full bg-muted" />
          ) : user ? (
            <UserMenu
              name={user.name}
              email={user.email}
              image={user.image}
            />
          ) : (
            <Link href="/login" className={buttonVariants()}>
              Log in
            </Link>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile links */}
      {mobileOpen && (
        <nav className="border-t bg-background px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            <Link
              href="/donation-requests"
              onClick={closeMobileMenu}
              className={mobileLinkClass}
            >
              Donation Requests
            </Link>

            {/* Funding is only shown after login */}
            {user && (
              <Link
                href="/funding"
                onClick={closeMobileMenu}
                className={mobileLinkClass}
              >
                Funding
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
