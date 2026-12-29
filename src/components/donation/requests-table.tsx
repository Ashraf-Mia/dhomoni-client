import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationRequest } from "@/lib/types";
import StatusBadge from "./status-badge";

type Props = {
  requests: DonationRequest[];

  renderActions?: (request: DonationRequest) => ReactNode;
  showRequester?: boolean;
};

export default function RequestsTable({
  requests,
  renderActions,
  showRequester = false,
}: Props) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>Recipient</TableHead>
            {showRequester && <TableHead>Requester</TableHead>}
            <TableHead>Location</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Blood group</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Donor</TableHead>
            {renderActions && (
              <TableHead className="text-right">Actions</TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((request) => (
            <TableRow key={request.id}>
              <TableCell className="whitespace-nowrap font-medium">
                {request.recipientName}
              </TableCell>
              {showRequester && (
                <TableCell className="whitespace-nowrap">
                  <p className="font-medium">{request.requesterName}</p>
                  <p className="text-xs text-muted-foreground">
                    {request.requesterEmail}
                  </p>
                </TableCell>
              )}
              <TableCell className="whitespace-nowrap">
                {request.recipientUpazila}, {request.recipientDistrict}
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {formatDate(request.donationDate)}
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {formatTime(request.donationTime)}
              </TableCell>
              <TableCell>
                <span className="inline-flex min-w-10 justify-center rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
                  {request.bloodGroup}
                </span>
              </TableCell>
              <TableCell>
                <StatusBadge status={request.status} />
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {request.donor &&
                (request.status === "inprogress" ||
                  request.status === "done") ? (
                  <div>
                    <p className="font-medium">{request.donor.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {request.donor.email}
                    </p>
                  </div>
                ) : request.status === "pending" ? (
                  <span className="text-sm text-muted-foreground">
                    Waiting for a donor
                  </span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
              {renderActions && (
                <TableCell className="text-right">
                  {renderActions(request)}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function RequestsTableSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-busy="true">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-12 w-full" />
      ))}
    </div>
  );
}
