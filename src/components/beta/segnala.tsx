"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Loader2, MessageSquareWarning, X } from "lucide-react";
import { SEGNALAZIONE_TIPI, type SegnalazioneTipo } from "@/lib/beta";

/**
 * Beta chiusa (6/12/2026): una riga sottile sotto la barra della versione dimostrativa, con «Segnala». Si apre una
 * finestra con cinque scelte e una casella di testo; la pagina e la larghezza dello schermo si aggiungono da sole.
 * Nessuna email, nessun dato sanitario richiesto.
 */
export function BetaSegnala() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [kind, setKind] = useState<SegnalazioneTipo>("bloccato");
  const [msg, setMsg] = useState("");
  const [stato, setStato] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [err, setErr] = useState<string | null>(null);

  async function invia(e: React.FormEvent) {
    e.preventDefault();
    setStato("busy");
    setErr(null);
    try {
      const res = await fetch("/api/v1/public/segnalazioni", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind, message: msg, page: pathname || "/", viewport: `${window.innerWidth}x${window.innerHeight}` }),
      });
      const d = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(d.message ?? "Non riuscito.");
      setStato("ok");
      setMsg("");
    } catch (e) {
      setStato("err");
      setErr(e instanceof Error ? e.message : "Non riuscito.");
    }
  }

  return (
    <div className="beta-bar no-print" data-testid="beta-bar">
      <p className="container-rc flex min-h-9 items-center justify-center gap-2 py-1 text-center">
        <span>Versione di prova: ogni tua impressione ci aiuta.</span>
        <button
          type="button"
          className="beta-bar-btn"
          data-testid="beta-segnala"
          onClick={() => {
            setStato("idle");
            ref.current?.showModal();
          }}
        >
          <MessageSquareWarning aria-hidden className="h-4 w-4" /> Segnala
        </button>
      </p>
      <dialog ref={ref} className="beta-dialog" aria-labelledby="beta-titolo" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        <div className="beta-dialog-in">
          <div className="flex items-start justify-between gap-3">
            <h2 id="beta-titolo" className="area-h2">
              Che cosa è successo?
            </h2>
            <button type="button" className="beta-close" aria-label="Chiudi" onClick={() => ref.current?.close()}>
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>
          {stato === "ok" ? (
            <div className="mt-4" role="status" data-testid="beta-grazie">
              <p className="flex items-center gap-2 text-lg font-bold text-ink">
                <Check aria-hidden className="h-6 w-6 text-teal" /> Grazie, l’abbiamo ricevuta.
              </p>
              <p className="meta mt-1">Sappiamo già su quale pagina eri: non serve altro.</p>
              <button type="button" className="btn btn-secondary mt-5 w-full" onClick={() => ref.current?.close()}>
                Torna al sito
              </button>
            </div>
          ) : (
            <form onSubmit={invia} className="mt-4 space-y-4">
              <fieldset>
                <legend className="sr-only">Tipo di segnalazione</legend>
                <div className="flex flex-wrap gap-2">
                  {SEGNALAZIONE_TIPI.map((t) => (
                    <label key={t.id} className="beta-kind">
                      <input type="radio" name="beta-kind" value={t.id} checked={kind === t.id} onChange={() => setKind(t.id)} />
                      <span>{t.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="block">
                <span className="field-label">Raccontaci in due parole</span>
                <textarea className="field-input mt-1.5" rows={4} maxLength={1500} required minLength={3} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Per esempio: non trovo dove si paga" data-testid="beta-testo" />
              </label>
              <p className="meta">Non scrivere qui dati sulla tua salute: ci serve solo sapere che cosa non va nel sito.</p>
              {err ? (
                <p role="alert" className="field-error">
                  {err}
                </p>
              ) : null}
              <button type="submit" className="btn btn-primary w-full" disabled={stato === "busy" || msg.trim().length < 3} data-testid="beta-invia">
                {stato === "busy" ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null} Invia
              </button>
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
}
