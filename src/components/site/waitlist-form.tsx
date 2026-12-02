"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { CircleCheck, Loader2 } from "lucide-react";
import { api } from "@/components/area/api";
import { currentSource, track } from "@/components/site/track";

type Interest = "completo" | "secondo-parere" | "strutture" | "archivio" | "visite" | "prevenzione" | "domicilio" | "famiglia" | "lingue" | "esami" | "aziende" | "farmacie" | "partner";
type State = { kind: "idle" } | { kind: "sending" } | { kind: "done"; already: boolean } | { kind: "error"; message: string };

const AVVISAMI_EVENT: Partial<Record<Interest, string>> = { completo: "avvisami-capisci", visite: "avvisami-medico", "secondo-parere": "avvisami-parere", domicilio: "avvisami-domicilio", famiglia: "avvisami-famiglia" };

const INPUT = "field-input";
/** 2/12/2026: anche aziende, farmacie e partner lasciano il nome dell'organizzazione e una nota (mai dati di salute). */
const B2B = new Set<Interest>(["strutture", "aziende", "farmacie", "partner"]);
const ORG_LABEL: Partial<Record<Interest, string>> = { strutture: "Nome della struttura (facoltativo)", aziende: "Nome dell'azienda (facoltativo)", farmacie: "Nome della farmacia (facoltativo)", partner: "Nome della società (facoltativo)" };

/**
 * Lista d'attesa. In questa versione dimostrativa non viene inviata alcuna email:
 * lo diciamo prima e dopo l'invio. L'iscrizione è un interesse non vincolante.
 */
/** Ciclo 4: il CAP si chiede solo dove serve a capire la zona. Obbligatorio per il domicilio, facoltativo per il video. */
const CAP_MODE: Partial<Record<Interest, "required" | "optional">> = { domicilio: "required", visite: "optional" };

export function WaitlistForm({ interest, afterTrial = false, compact = false, defaultCap = "" }: { interest: Interest; afterTrial?: boolean; compact?: boolean; defaultCap?: string }) {
  const capMode = CAP_MODE[interest];
  const [cap, setCap] = useState(defaultCap);
  const uid = useId();
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<State>({ kind: "idle" });
  /**
   * 17/11/2026 (20 interventi, punto 17): dopo l'invio il modulo (alto) è sostituito dalla conferma (bassa) e su telefono
   * la conferma finiva sopra il bordo dello schermo. La portiamo in vista e le diamo il fuoco, così la legge anche chi
   * usa un lettore di schermo o la tastiera.
   */
  const doneRef = useRef<HTMLDivElement>(null);
  const done = state.kind === "done";
  useEffect(() => {
    const el = doneRef.current;
    if (!done || !el) return;
    el.focus({ preventScroll: true });
    const r = el.getBoundingClientRect();
    if (r.top < 96 || r.bottom > window.innerHeight) {
      el.scrollIntoView({ block: r.height > window.innerHeight - 120 ? "start" : "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }, [done]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) {
      setState({ kind: "error", message: "Per iscriverti devi accettare l'informativa privacy (bozza)." });
      return;
    }
    const zona = cap.trim();
    if (capMode && (zona ? !/^\d{5}$/.test(zona) : capMode === "required")) {
      setState({ kind: "error", message: "Scrivi il CAP con 5 cifre: ci serve solo per sapere in quale zona avvisarti." });
      return;
    }
    setState({ kind: "sending" });
    try {
      const r = await api<{ ok: true; already?: boolean }>("/api/v1/waitlist", {
        method: "POST",
        body: {
          email,
          interest,
          ...(B2B.has(interest) && organization.trim() ? { organization: organization.trim() } : {}),
          ...(note.trim() ? { note: note.trim() } : {}),
          ...(capMode && zona ? { cap: zona } : {}),
          consent: true,
          source: currentSource(),
        },
      });
      // Ciclo 2: conteggio anonimo dell'iscrizione per servizio (solo il nome dell'evento e la sorgente).
      const ev = AVVISAMI_EVENT[interest];
      if (ev && !r.already) track(ev);
      // Ciclo 3, fase 1: iscrizione arrivata subito dopo una prova (esempio o account demo).
      if (afterTrial && !r.already) track("avvisami-da-prova");
      setState({ kind: "done", already: Boolean(r.already) });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : "Errore imprevisto." });
    }
  }

  if (state.kind === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className={`scroll-mt-28 outline-none ${compact ? "" : "card p-6 sm:p-8"}`} data-testid="waitlist-done">
        <p className="flex items-center gap-2.5 text-xl font-bold text-ink">
          <CircleCheck aria-hidden className="h-6 w-6 shrink-0 text-sage-deep" /> {state.already ? "Eri già in lista." : "Interesse registrato."}
        </p>
        <p className="mt-3 text-[1.0625rem] text-ink-soft">
          In questa versione dimostrativa non inviamo alcuna email: la tua iscrizione è solo un&apos;espressione di interesse non vincolante. Non ti scriveremo finché il servizio non sarà attivo e non ci sarà alcun obbligo per te.
        </p>
        {AVVISAMI_EVENT[interest] ? (
          <div className="mt-5 border-t border-line pt-5" data-testid="waitlist-next">
            <p className="text-[1.0625rem] font-bold text-ink">Intanto, gratis e senza registrarti:</p>
            <ul className="mt-2 space-y-1">
              <li>
                <Link href="/punto-di-partenza" className="link inline-flex min-h-11 items-center">
                  Crea il tuo Punto di Partenza
                </Link>
              </li>
              <li>
                <Link href="/strumenti/preparati-alla-visita" className="link inline-flex min-h-11 items-center">
                  Preparati alla prossima visita
                </Link>
              </li>
            </ul>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={compact ? "space-y-5" : "card space-y-5 p-6 sm:p-8"} aria-label="Lista d'attesa">
      <p className="text-[1.0625rem] text-ink-soft">
        {compact
          ? // Quarto giro, punto 8: prima diceva «Solo la tua email: nessuna email…» anche sopra il campo del CAP.
            `${capMode ? "Email e CAP" : "Solo l'email"}, nessun impegno. In questa versione di prova non ti scriviamo ancora. Non inserire dati sulla salute.`
          : `Lascia ${capMode ? "email e CAP" : "la tua email"} per dirci che ti interessa: non è un impegno. In questa versione di prova non ti scriviamo ancora. Non inserire dati sulla salute.`}
      </p>
      <div>
        <label htmlFor={`${uid}-email`} className="field-label">
          Indirizzo email
        </label>
        <input id={`${uid}-email`} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={INPUT} placeholder="nome@esempio.it" maxLength={254} />
      </div>
      {capMode ? (
        <div>
          <label htmlFor={`${uid}-cap`} className="field-label">
            {capMode === "required" ? "CAP dove vorresti la visita" : "Il tuo CAP (facoltativo)"}
          </label>
          <input id={`${uid}-cap`} type="text" inputMode="numeric" autoComplete="postal-code" required={capMode === "required"} value={cap} onChange={(e) => setCap(e.target.value)} className={`${INPUT} max-w-44`} placeholder="25122" maxLength={5} />
          <p className="field-hint">Solo il CAP, non l&apos;indirizzo: ci dice in quali zone c&apos;è richiesta.</p>
        </div>
      ) : null}
      {B2B.has(interest) ? (
        <div>
          <label htmlFor={`${uid}-org`} className="field-label">
            {ORG_LABEL[interest]}
          </label>
          <input id={`${uid}-org`} type="text" autoComplete="organization" value={organization} onChange={(e) => setOrganization(e.target.value)} className={INPUT} maxLength={120} />
        </div>
      ) : null}
      {/* La nota libera c'è solo per le strutture: per i servizi sanitari un campo aperto inviterebbe a scrivere dati di salute. */}
      {B2B.has(interest) ? (
        <div>
          <label htmlFor={`${uid}-note`} className="field-label">
            Nota (facoltativa)
          </label>
          <textarea id={`${uid}-note`} rows={3} value={note} onChange={(e) => setNote(e.target.value)} className={INPUT} maxLength={500} />
        </div>
      ) : null}
      <label className="field-check">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>
          Ho letto l&apos;
          <Link href="/privacy-policy" className="link">
            informativa privacy
          </Link>{" "}
          (bozza in revisione) e acconsento al trattamento della mia email per la lista d&apos;attesa.
        </span>
      </label>
      {state.kind === "error" ? (
        <p role="alert" className="field-error">
          {state.message}
        </p>
      ) : null}
      <button type="submit" className="btn btn-primary btn-lg w-full sm:w-auto" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null}
        {interest === "domicilio" ? "Avvisami per la mia zona" : "Iscrivimi alla lista d'attesa"}
      </button>
    </form>
  );
}
