import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const tones = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
  secondary: "bg-secondary/10 text-secondary",
} as const;

type Props = {
  title: string;
  icon: LucideIcon;
  tone: keyof typeof tones;
  value?: string;
  hint?: string;
  loading?: boolean;
};

export default function StatCard({
  title,
  icon: Icon,
  tone,
  value,
  hint,
  loading,
}: Props) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        <div
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded-2xl",
            tones[tone],
          )}
        >
          <Icon className="size-7" aria-hidden />
        </div>

        <div className="min-w-0 space-y-1">
          {loading ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <p className="font-heading text-3xl font-semibold leading-none">
              {value}
            </p>
          )}
          <p className="text-sm font-medium">{title}</p>
          {hint && !loading && (
            <p className="text-xs text-muted-foreground">{hint}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
