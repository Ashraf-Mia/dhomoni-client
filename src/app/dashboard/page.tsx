"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { signOutUser } from "@/lib/auth-actions";

export default function DashboardTest() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [out, setOut] = useState("");

  const call = async (path: string) => {
    try {
      setOut(JSON.stringify(await apiFetch(path), null, 2));
    } catch (e) {
      setOut(String(e));
    }
  };

  return (
    <main className="mx-auto max-w-xl space-y-4 p-8">
      <h1 className="text-2xl text-primary">Dashboard (test)</h1>
      <p>
        {session?.user.name} · role: {session?.user.role} · status:{" "}
        {session?.user.status}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => call("/me")}>
          GET /me
        </Button>
        <Button variant="outline" onClick={() => call("/admin-test")}>
          GET /admin-test
        </Button>
        <Button
          variant="secondary"
          onClick={async () => {
            await signOutUser();
            router.replace("/login");
          }}
        >
          Log out
        </Button>
      </div>
      <pre className="overflow-auto rounded-lg bg-muted p-4 text-xs">{out}</pre>
    </main>
  );
}
