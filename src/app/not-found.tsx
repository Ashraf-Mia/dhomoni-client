import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-5xl text-primary">404</h1>
      <h2 className="text-2xl">Page not found</h2>
      <p className="max-w-md text-muted-foreground">
        The page you are looking for doesn&apos;t exist or may have been moved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={buttonVariants({ size: "lg" })}>
          Back to home
        </Link>
        <Link
          href="/donation-requests"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          View donation requests
        </Link>
      </div>
    </div>
  );
}
