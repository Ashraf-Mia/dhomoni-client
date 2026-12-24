"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/constants";
import {
  dashboardItems,
  getItemsForRole,
  siteItems,
  type NavItem,
} from "./nav-config";

type Props = {
  role: Role;
  onNavigate?: () => void;
};

const isActive = (href: string, pathname: string) =>
  href === "/" || href === "/dashboard"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);

function NavGroup({
  title,
  items,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="space-y-1">
      <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wider text-sidebar-foreground/50">
        {title}
      </p>
      {items.map((item) => {
        const active = isActive(item.href, pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
          >
            <item.icon className="size-4 shrink-0" />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

export default function SidebarNav({ role, onNavigate }: Props) {
  return (
    <nav className="space-y-6" aria-label="Dashboard navigation">
      <NavGroup
        title="Dashboard"
        items={getItemsForRole(dashboardItems, role)}
        onNavigate={onNavigate}
      />
      <NavGroup
        title="Explore"
        items={getItemsForRole(siteItems, role)}
        onNavigate={onNavigate}
      />
    </nav>
  );
}
