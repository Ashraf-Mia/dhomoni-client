import { cn } from "@/lib/utils";
import { Reveal } from "./motion-primitives";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: Props) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl space-y-3",
        align === "center" && "mx-auto text-center",
      )}
    >
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      {description && <p className="text-muted-foreground">{description}</p>}
    </Reveal>
  );
}
