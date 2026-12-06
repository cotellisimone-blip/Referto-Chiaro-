"use client";

import { useState } from "react";
import { CircleCheck, Loader2, Send } from "lucide-react";
import { SPECIALITA } from "@/domain/secondo-parere/specialita";

/**
 * La candidatura dello specialista (6/12/2026). Solo dati professionali, mai dati di pazienti. Il profilo resta
 * invisibile finché non abbiamo verificato Albo, assicurazione e contratto. Nella versione dimostrativa non si salva.
 */
export function CandidaturaForm({ feeMin, feeMax, feeDefault, quota }: { feeMin: number; feeMax: number; feeDefault: number; quota: number }) {
  const [f, setF] = useState({ title: "Dott.", fullName: "", email: "", phone: "", specialtySlug: SPECIALITA[0].slug, ordine: "", city: "", workplace: "", years: 10, vatNumber: "", insurance: "", bio: "", fee: feeDefault, days: 3 });
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<{ kind: "idle" } | { kind: "sending" } | { kind: "done"; demo: boolean } | { kind: "error"; message: string }>({ kind: "idle" });
  const euro = (c: number) => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: 0 }).format(c / 100);
  const set = (k: keyof typeof f, v: string | number) => setF({ ...f, [k]: v });

  if (state.kind === "done")
    return (
      <div className="sp-cand-done" role="status" data-testid="candidatura-ok">
        <CircleCheck aria-hidden className="tm-ic" />
        <h3>{state.demo ? "Modulo compilato correttamente" : "Candidatura ricevuta"}</h3>
        <p>
          {state.demo
            ? "Questa è la versione dimostrativa: la candidatura non è stata salvata. Nel sito vero ti scriviamo entro pochi giorni lavorativi per la verifica e il contratto."
            : "Ti scriviamo per email per la verifica dell’iscrizione all’Albo, dell’assicurazione e per il contratto. Il tuo profilo comparirà sul sito solo dopo."}
        </p>
      </div>
    );

  return (
    <form
      className="sp-cand"
      data-testid="candidatura"
      onSubmit={async (e) => {
        e.preventDefault();
        setState({ kind: "sending" });
        try {
          const res = await fetch("/api/v1/public/medici/candidatura", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: f.title, fullName: f.fullName, email: f.email, phone: f.phone, specialtySlug: f.specialtySlug, ordine: f.ordine, city: f.city, workplace: f.workplace, years: Number(f.years), vatNumber: f.vatNumber.replace(/\s/g, ""), insurance: f.insurance, bio: f.bio, feeCents: f.fee, responseDays: f.days, consent }),
          });
          const d = (await res.json().catch(() => ({}))) as { demo?: boolean; message?: string };
          if (!res.ok) throw new Error(d.message ?? "Invio non riuscito. Riprova.");
          setState({ kind: "done", demo: Boolean(d.demo) });
        } catch (err) {
          setState({ kind: "error", message: err instanceof Error ? err.message : "Invio non riuscito." });
        }
      }}
    >
      <fieldset>
        <legend>Chi sei</legend>
        <div className="sp-cand-row sp-cand-row-name">
          <label>
            <span>Titolo</span>
            <select className="field-input" value={f.title} onChange={(e) => set("title", e.target.value)}>
              {["Dott.", "Dott.ssa", "Prof.", "Prof.ssa"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Nome e cognome</span>
            <input className="field-input" required minLength={4} maxLength={80} autoComplete="name" value={f.fullName} onChange={(e) => set("fullName", e.target.value)} />
          </label>
        </div>
        <div className="sp-cand-row">
          <label>
            <span>Email</span>
            <input className="field-input" type="email" required autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} />
          </label>
          <label>
            <span>Telefono</span>
            <input className="field-input" type="tel" required minLength={6} autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} />
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>La tua professione</legend>
        <div className="sp-cand-row">
          <label>
            <span>Specialità</span>
            <select className="field-input" value={f.specialtySlug} onChange={(e) => set("specialtySlug", e.target.value)}>
              {SPECIALITA.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.nome}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Iscrizione all’Ordine</span>
            <input className="field-input" required minLength={4} maxLength={120} placeholder="Ordine di Brescia, n. 1234" value={f.ordine} onChange={(e) => set("ordine", e.target.value)} />
          </label>
        </div>
        <div className="sp-cand-row">
          <label>
            <span>Dove lavori</span>
            <input className="field-input" maxLength={140} value={f.workplace} onChange={(e) => set("workplace", e.target.value)} />
          </label>
          <label>
            <span>Città</span>
            <input className="field-input" required minLength={2} maxLength={80} value={f.city} onChange={(e) => set("city", e.target.value)} />
          </label>
        </div>
        <div className="sp-cand-row">
          <label>
            <span>Anni di esperienza</span>
            <input className="field-input" type="number" inputMode="numeric" min={0} max={60} value={f.years} onChange={(e) => set("years", Number(e.target.value) || 0)} />
          </label>
          <label>
            <span>Partita IVA</span>
            <input className="field-input" required inputMode="numeric" pattern="(IT)?[0-9]{11}" placeholder="11 cifre" value={f.vatNumber} onChange={(e) => set("vatNumber", e.target.value)} />
          </label>
        </div>
        <label>
          <span>Assicurazione professionale (compagnia e numero di polizza)</span>
          <input className="field-input" required minLength={3} maxLength={140} value={f.insurance} onChange={(e) => set("insurance", e.target.value)} />
        </label>
        <label>
          <span>Due righe su di te (facoltative: le completi poi nel profilo)</span>
          <textarea className="field-input" rows={3} maxLength={900} value={f.bio} onChange={(e) => set("bio", e.target.value)} />
        </label>
      </fieldset>
      <fieldset>
        <legend>Come vuoi lavorare</legend>
        <label>
          <span>
            Il tuo onorario: <b>{euro(f.fee)}</b> · la persona paga {euro(f.fee + quota)}
          </span>
          <input type="range" min={feeMin} max={feeMax} step={500} value={f.fee} onChange={(e) => set("fee", Number(e.target.value))} aria-describedby="cand-fee-aiuto" />
          <small id="cand-fee-aiuto">
            Fra {euro(feeMin)} e {euro(feeMax)}. Lo cambi quando vuoi dal tuo profilo.
          </small>
        </label>
        <div className="sp-cand-days" role="group" aria-label="Di solito rispondi entro, in giorni lavorativi">
          <span>Di solito rispondi entro (giorni lavorativi)</span>
          <div>
            {[1, 2, 3, 4, 5].map((d) => (
              <button key={d} type="button" aria-pressed={f.days === d} onClick={() => set("days", d)}>
                {d}
              </button>
            ))}
          </div>
        </div>
      </fieldset>
      <label className="field-check">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        <span>Dichiaro che i dati sono veri e acconsento al loro uso per verificare la mia iscrizione e preparare il contratto.</span>
      </label>
      {state.kind === "error" ? (
        <p role="alert" className="field-error">
          {state.message}
        </p>
      ) : null}
      <button type="submit" className="tm-btn tm-btn-ink" disabled={state.kind === "sending" || !consent}>
        {state.kind === "sending" ? <Loader2 aria-hidden className="tm-ic animate-spin" /> : <Send aria-hidden className="tm-ic" />} Invia la candidatura
      </button>
    </form>
  );
}
