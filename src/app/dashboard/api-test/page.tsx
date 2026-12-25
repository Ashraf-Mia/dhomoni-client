"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ApiError, apiFetch } from "@/lib/api";

export default function ApiTester() {
  const [method, setMethod] = useState("GET");
  const [path, setPath] = useState("/donation-requests/my");
  const [body, setBody] = useState("");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    setLoading(true);
    try {
      const res = await apiFetch(path, {
        method,
        body: body.trim() ? body : undefined,
      });
      setOut(JSON.stringify(res, null, 2));
    } catch (e) {
      setOut(
        e instanceof ApiError
          ? `${e.status}: ${e.message}\n${JSON.stringify(e.details ?? "", null, 2)}`
          : String(e),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl">API tester (temporary)</h1>
      <div className="flex gap-2">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="rounded-md border bg-background px-3 text-sm"
        >
          {["GET", "POST", "PATCH", "PUT", "DELETE"].map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <Input value={path} onChange={(e) => setPath(e.target.value)} />
        <Button onClick={send} disabled={loading}>
          Send
        </Button>
      </div>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="JSON body"
        rows={10}
        className="w-full rounded-md border bg-background p-3 font-mono text-xs"
      />
      <pre className="max-h-[28rem] overflow-auto rounded-lg bg-muted p-4 text-xs">
        {out}
      </pre>
    </div>
  );
}
