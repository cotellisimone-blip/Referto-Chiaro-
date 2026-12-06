"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

export function BetaIngresso() {
  const [codice, setCodice] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  return (
    <form
      className="form-card mt-7 space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setErr(null);
        try {
          const res = await fetch("/api/v1/public/beta", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ codice }) });
          const d = (await res.json().catch(() => ({}))) as { message?: string };
          if (!res.ok) throw new Error(d.message ?? "Codice non valido.");
          const da = new URLSearchParams(window.location.search).get("da");
          window.location.assign(da && da.startsWith("/") && !da.startsWith("//") ? da : "/");
        } catch (e) {
          setErr(e instanceof Error ? e.message : "Codice non valido.");
          setBusy(false);
        }
      }}
    >
      <label className="block">
        <span className="field-label">Il tuo codice</span>
        <input className="field-input mt-1.5 uppercase tracking-wider" autoComplete="off" autoCapitalize="characters" spellCheck={false} required minLength={4} maxLength={40} value={codice} onChange={(e) => setCodice(e.target.value)} data-testid="beta-codice" />
      </label>
      {err ? (
        <p role="alert" className="field-error">
          {err}
        </p>
      ) : null}
      <button type="submit" className="btn btn-primary btn-lg w-full" disabled={busy} data-testid="beta-entra">
        {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null} Entra <ArrowRight aria-hidden className="h-5 w-5" />
      </button>
    </form>
  );
}
