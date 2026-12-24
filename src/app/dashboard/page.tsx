"use client";

import { authClient } from "@/lib/auth-client";

export default function DashboardHome() {
  const { data: session } = authClient.useSession();

  return (
    <div className="space-y-2">
      <h1 className="text-3xl">
        Welcome, <span className="text-primary">{session?.user.name}</span>
      </h1>
      <p className="capitalize text-muted-foreground">
        Signed in as {session?.user.role}
      </p>
    </div>
  );
}
