import Link from "next/link";
import { Droplet } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-primary p-12 text-primary-foreground lg:flex">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-2xl font-semibold"
        >
          <Droplet className="size-6 fill-current" />
          Dhomoni
        </Link>

        <div className="space-y-4">
          <h2 className="font-heading text-4xl font-semibold leading-tight">
            One donation can help save up to three lives.
          </h2>
          <p className="max-w-md text-primary-foreground/80">
            Join Bangladesh&apos;s blood donor community. Register once, and be
            there when someone nearby needs you.
          </p>
        </div>

        <p className="text-sm text-primary-foreground/70">© Dhomoni</p>
      </aside>

      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-lg">{children}</div>
      </main>
    </div>
  );
}
