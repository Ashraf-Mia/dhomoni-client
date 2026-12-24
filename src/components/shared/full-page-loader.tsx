import { Droplet } from "lucide-react";

export default function FullPageLoader({
  label = "Loading...",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background"
    >
      <Droplet className="size-10 animate-pulse fill-primary text-primary" />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
