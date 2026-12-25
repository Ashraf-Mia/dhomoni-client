import type { ReactNode } from "react";

type Props = {
  name?: string;
  description: string;
  action?: ReactNode;
};

export default function WelcomeBanner({ name, description, action }: Props) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl">
          Welcome back, {name ?? "friend"}
        </h1>
        <p className="max-w-xl text-primary-foreground/80">{description}</p>
      </div>
      {action}
    </section>
  );
}
