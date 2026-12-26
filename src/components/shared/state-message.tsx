import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

type Props = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function StateMessage({ title, description, children }: Props) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
        <h2 className="font-heading text-xl font-semibold">{title}</h2>
        {description && (
          <p className="max-w-md text-muted-foreground">{description}</p>
        )}
        {children}
      </CardContent>
    </Card>
  );
}
