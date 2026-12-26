"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { USER_STATUSES, USER_STATUS_LABELS } from "@/lib/constants";

type Status = (typeof USER_STATUSES)[number];

type Props = {
  value?: Status;
  onChange: (value?: Status) => void;
};

export default function UserStatusFilter({ value, onChange }: Props) {
  return (
    <div className="w-full sm:w-56">
      <Label htmlFor="user-status-filter" className="sr-only">
        Filter by status
      </Label>
      <Select
        value={value ?? "all"}
        onValueChange={(v) => onChange(v === "all" ? undefined : (v as Status))}
      >
        <SelectTrigger id="user-status-filter" className="w-full">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All users</SelectItem>
          {USER_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {USER_STATUS_LABELS[status]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
