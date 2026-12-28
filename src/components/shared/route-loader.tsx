import { Spinner } from "@/components/ui/spinner";

/**
 * Lightweight loading UI shown while a route segment is loading.
 * Used by the loading.tsx files of the site, dashboard, and auth groups.
 */
export default function RouteLoader({
  label = "Loading...",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center"
    >
      <Spinner className="size-8 text-primary" />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
