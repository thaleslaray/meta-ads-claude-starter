"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch, setSecret } from "@/lib/auth";

type State = "checking" | "locked" | "open";

/** Nothing renders until the server accepts the password. */
export default function LoginGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>("checking");
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const check = useCallback(async (submitted: boolean) => {
    try {
      const r = await apiFetch("/api/accounts");
      if (r.ok) return setState("open");
      const body = await r.json().catch(() => ({}));
      setError(r.status === 401 ? (submitted ? "Wrong password." : "") : (body.detail ?? `HTTP ${r.status}`));
    } catch {
      setError("Could not reach the server.");
    }
    setState("locked");
  }, []);

  useEffect(() => {
    check(false);
  }, [check]);

  if (state === "open") return <>{children}</>;
  if (state === "checking") return null;

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <form
        className="w-full max-w-xs flex flex-col gap-3 bg-surface border border-border rounded-xl p-6"
        onSubmit={(e) => {
          e.preventDefault();
          setSecret(value.trim());
          check(true);
        }}
      >
        <label htmlFor="secret" className="text-sm font-bold text-text">
          Dashboard password
        </label>
        <input
          id="secret"
          type="password"
          autoComplete="current-password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="bg-surface-2 border border-border-strong rounded-md px-3 py-2 text-text"
        />
        <button type="submit" className="bg-accent text-black font-bold rounded-md px-3 py-2">
          Enter
        </button>
        {error && <p className="text-xs text-warn">{error}</p>}
      </form>
    </main>
  );
}
