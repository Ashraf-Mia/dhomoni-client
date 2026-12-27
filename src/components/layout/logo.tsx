import Link from "next/link";
import { Droplet } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  tone?: "default" | "light";
  className?: string;
};

export default function Logo({ tone = "default", className }: Props) {
  return (
    <Link
      href="/"
      aria-label="Dhomoni home"
      className={cn(
        "flex items-center gap-2 font-heading text-xl font-semibold",
        tone === "light" ? "text-white" : "text-foreground",
        className,
      )}
    >
      <Droplet
        className={cn(
          "size-6",
          tone === "light"
            ? "fill-rose-400 text-rose-400"
            : "fill-primary text-primary",
        )}
      />
      Dhomoni
    </Link>
  );
}
