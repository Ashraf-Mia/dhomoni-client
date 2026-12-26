import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getInitials } from "@/lib/format";
import type { Profile } from "@/lib/types";
import UserActions from "./user-actions";
import { RoleBadge, UserStatusBadge } from "./user-badges";

type Props = {
  users: Profile[];
  currentUserId?: string;
};

export default function UsersTable({ users, currentUserId }: Props) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-16">Avatar</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => {
            const isSelf = user.id === currentUserId;
            // নিজেকে বা অ্যাডমিনকে ব্লক/বদল করা যায় না (সার্ভারও আটকায়)
            const hasActions = !isSelf && user.role !== "admin";

            return (
              <TableRow key={user.id}>
                <TableCell>
                  <Avatar className="size-9">
                    <AvatarImage
                      src={user.image ?? undefined}
                      alt={user.name}
                    />
                    <AvatarFallback className="bg-muted text-xs">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell className="whitespace-nowrap font-medium">
                  {user.name}
                  {isSelf && (
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      (You)
                    </span>
                  )}
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {user.email}
                </TableCell>
                <TableCell>
                  <RoleBadge role={user.role} />
                </TableCell>
                <TableCell>
                  <UserStatusBadge status={user.status} />
                </TableCell>
                <TableCell className="text-right">
                  {hasActions ? (
                    <UserActions user={user} />
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
