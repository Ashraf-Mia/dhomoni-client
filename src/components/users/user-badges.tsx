import { Badge } from "@/components/ui/badge";
import type { Role } from "@/lib/constants";
import type { UserStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const roleStyles: Record<Role, string> = {
  admin: "bg-primary/10 text-primary",
  volunteer: "bg-sky-100 text-sky-800",
  donor: "bg-muted text-muted-foreground",
};

const statusStyles: Record<UserStatus, string> = {
  active: "bg-teal-100 text-teal-800",
  blocked: "bg-red-100 text-red-800",
};

export function RoleBadge({ role }: { role: Role }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-transparent font-medium capitalize",
        roleStyles[role],
      )}
    >
      {role}
    </Badge>
  );
}

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-transparent font-medium capitalize",
        statusStyles[status],
      )}
    >
      {status}
    </Badge>
  );
}
