"use client";

import { useState } from "react";
import { ArrowRight, Loader2, Route, ShieldCheck, Stethoscope, UserRound } from "lucide-react";
import { api } from "@/components/area/api";

/**
 * La prova del secondo parere, con i quattro ruoli veri del sito (6/12/2026): chi chiede, lo specialista, il medico che
 * smista e l'amministrazione. Account dimostrativi, documenti inventati, nessun addebito.
 */
const RUOLI = [
  { key: "paziente", I: UserRound, t: "Chi chiede il parere", p: "Prepari una richiesta con documenti di esempio, scegli lo specialista o «Scegliete voi», paghi (simulato) dopo il suo sì e leggi il parere.", go: "/area-personale/secondo-parere/nuovo", cta: "Prova come paziente" },
  { key: "physician", I: Stethoscope, t: "Lo specialista", p: "Leggi il caso, accetti indicando i giorni o chiedi un documento, scrivi il parere in cinque parti e lo firmi. E modifichi il tuo profilo pubblico.", go: "/medico", cta: "Prova come specialista" },
  { key: "triage", I: Route, t: "Il medico che smista", p: "Ricevi le richieste di chi ha scelto «Scegliete voi» e le affidi allo specialista più adatto.", go: "/medico", cta: "Prova lo smistamento" },
  { key: "admin", I: ShieldCheck, t: "L’amministrazione", p: "Verifichi le candidature (Albo, assicurazione, contratto), segui i casi e le date promesse, pubblichi le domande e risposte.", go: "/admin/medici", cta: "Prova l’amministrazione" },
] as const;

export function ProvaRuoli() {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  async function enter(key: (typeof RUOLI)[number]["key"], go: string) {
    setBusy(key);
    setError(null);
    try {
      if (key === "paziente") await api("/api/v1/auth/demo", { method: "POST", body: {} });
      else await api("/api/v1/auth/demo-ruolo", { method: "POST", body: { role: key } });
      window.location.assign(go);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Errore");
      setBusy(null);
    }
  }
  return (
    <>
      {error ? (
        <p role="alert" className="field-error mb-6">
          {error}
        </p>
      ) : null}
      <ol className="sp-ruoli" data-testid="sp-prova-ruoli">
        {RUOLI.map(({ key, I, t, p, go, cta }, i) => (
          <li key={key}>
            <span className="sp-ruoli-n">{i + 1}</span>
            <I aria-hidden className="tm-ic" />
            <b>{t}</b>
            <p>{p}</p>
            <button type="button" className="tm-btn tm-btn-ink" disabled={busy !== null} onClick={() => enter(key, go)}>
              {busy === key ? <Loader2 aria-hidden className="tm-ic animate-spin" /> : null} {cta} <ArrowRight aria-hidden className="tm-ic" />
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}
