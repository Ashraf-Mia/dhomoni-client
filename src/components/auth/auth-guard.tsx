"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import FullPageLoader from "@/components/shared/full-page-loader";
import { authClient } from "@/lib/auth-client";
import type { Role } from "@/lib/constants";

type Props = {
  children: ReactNode;
  roles?: Role[];
};

export default function AuthGuard({ children, roles }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [isPending, session, pathname, router]);

  if (isPending || !session) {
    return <FullPageLoader />;
  }

  if (roles && !roles.includes(session.user.role as Role)) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-5xl text-primary">403</h1>
        <p className="max-w-sm text-muted-foreground">
          You don&apos;t have permission to view this page.
        </p>
        <Link href="/dashboard" className={buttonVariants()}>
          Back to dashboard
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
