import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { DonationStatus } from "@/lib/types";

const styles: Record<DonationStatus, string> = {
  pending: "bg-amber-100 text-amber-800",
  inprogress: "bg-sky-100 text-sky-800",
  done: "bg-teal-100 text-teal-800",
  canceled: "bg-red-100 text-red-800",
};

const labels: Record<DonationStatus, string> = {
  pending: "Pending",
  inprogress: "In progress",
  done: "Done",
  canceled: "Canceled",
};

export default function StatusBadge({ status }: { status: DonationStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn("border-transparent font-medium", styles[status])}
    >
      {labels[status]}
    </Badge>
  );
}
