import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatTimestamp, getInitials } from "@/lib/format";
import type { FundingItem } from "@/lib/types";

export default function FundsTable({ items }: { items: FundingItem[] }) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>Donor</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="text-right">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary"
                  >
                    {getInitials(item.donorName)}
                  </span>
                  <span className="font-medium">{item.donorName}</span>
                </div>
              </TableCell>
              <TableCell className="whitespace-nowrap text-right font-heading font-semibold">
                {formatCurrency(item.amount)}
              </TableCell>
              <TableCell className="whitespace-nowrap text-right text-muted-foreground">
                {formatTimestamp(item.paidAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
