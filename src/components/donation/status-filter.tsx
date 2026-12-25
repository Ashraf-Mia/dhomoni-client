"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DONATION_STATUSES, DONATION_STATUS_LABELS } from "@/lib/constants";

type Status = (typeof DONATION_STATUSES)[number];

type Props = {
  value?: Status;
  onChange: (value?: Status) => void;
};

export default function StatusFilter({ value, onChange }: Props) {
  return (
    <div className="w-full sm:w-56">
      <Label htmlFor="status-filter" className="sr-only">
        Filter by status
      </Label>
      <Select
        value={value ?? "all"}
        onValueChange={(v) => onChange(v === "all" ? undefined : (v as Status))}
      >
        <SelectTrigger id="status-filter" className="w-full">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {DONATION_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {DONATION_STATUS_LABELS[status]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
