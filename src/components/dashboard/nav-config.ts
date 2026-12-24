import {
  ClipboardList,
  Droplet,
  HandCoins,
  Home,
  LayoutDashboard,
  Plus,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/lib/constants";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  roles: Role[];
};

const ALL: Role[] = ["admin", "volunteer", "donor"];

export const dashboardItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ALL },
  {
    label: "All Users",
    href: "/dashboard/all-users",
    icon: Users,
    roles: ["admin"],
  },
  {
    label: "My Donation Requests",
    href: "/dashboard/my-donation-requests",
    icon: ClipboardList,
    roles: ["donor"],
  },
  {
    label: "All Blood Donation Requests",
    href: "/dashboard/all-blood-donation-request",
    icon: Droplet,
    roles: ["admin", "volunteer"],
  },
  {
    label: "Create Donation Request",
    href: "/dashboard/create-donation-request",
    icon: Plus,
    roles: ALL,
  },
  { label: "Profile", href: "/dashboard/profile", icon: User, roles: ALL },
];

export const siteItems: NavItem[] = [
  { label: "Home", href: "/", icon: Home, roles: ALL },
  {
    label: "Donation Requests",
    href: "/donation-requests",
    icon: Droplet,
    roles: ALL,
  },
  { label: "Funding", href: "/funding", icon: HandCoins, roles: ALL },
];

export const getItemsForRole = (items: NavItem[], role: Role) =>
  items.filter((item) => item.roles.includes(role));
