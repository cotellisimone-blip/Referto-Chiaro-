"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Camera, Check, ExternalLink, Loader2, Trash2 } from "lucide-react";
import { api, ApiError } from "@/components/area/api";
import { Avatar } from "@/components/secondo-parere/parts";
import type { PhysicianDetail } from "@/domain/physicians/repository";
import { CONDIZIONI, CONDIZIONI_BOZZA, CONDIZIONI_VERSIONE } from "@/content/condizioni-specialisti";

/**
 * Il profilo pubblico lo scrive lo specialista (6/12/2026): presentazione, curriculum, temi, onorario dentro la
 * forchetta, giorni di risposta, quante richieste a settimana, pausa. La foto la carica lui (decisione di Simone):
 * mai foto scelte da noi. I profili di esempio non hanno foto.
 */

type Fees = { min: number; max: number; quota: number };
type Lines = { formazione: string; esperienze: string; temi: string };

const euro = (c: number) => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100);
const toLines = (a: string[]) => a.join("\n");
const fromLines = (s: string) =>
  s
    .split("\n")
    .map((x) => x.trim())
    .filter((x) => x.length >= 2)
    .slice(0, 8);

export function ProfiloMedico() {
  const [p, setP] = useState<PhysicianDetail | null>(null);
  const [fees, setFees] = useState<Fees | null>(null);
  const [form, setForm] = useState<{ bio: string; workplace: string; city: string; years: number; fee: number; days: number; cap: number; paused: boolean; cv: Lines } | null>(null);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [photoMsg, setPhotoMsg] = useState<string | null>(null);
  const [photoVersion, setPhotoVersion] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  async function load() {
    const r = await api<{ profile: PhysicianDetail; fees: Fees }>("/api/v1/medico/profilo");
    setP(r.profile);
    setFees(r.fees);
    setForm({
      bio: r.profile.bio ?? "",
      workplace: r.profile.workplace ?? "",
      city: r.profile.city ?? "",
      years: r.profile.years ?? 0,
      fee: r.profile.feeCents,
      days: r.profile.responseDays,
      cap: r.profile.weeklyCapacity,
      paused: r.profile.paused,
      cv: { formazione: toLines(r.profile.cv.formazione), esperienze: toLines(r.profile.cv.esperienze), temi: toLines(r.profile.cv.temi) },
    });
  }
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- caricamento iniziale dal server
    load().catch((e) => setError(e.message));
  }, []);

  if (error && !p) return <p role="alert" className="field-error">{error}</p>;
  if (!p || !form || !fees) return <div className="h-64 animate-pulse rounded-[var(--radius-lg)] bg-mist" aria-busy="true" />;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setBusy(true);
    setError(null);
    setSaved(false);
    try {
      await api("/api/v1/medico/profilo", {
        method: "PUT",
        body: { bio: form.bio, workplace: form.workplace, city: form.city, years: form.years, feeCents: form.fee, responseDays: form.days, weeklyCapacity: form.cap, paused: form.paused, cv: { formazione: fromLines(form.cv.formazione), esperienze: fromLines(form.cv.esperienze), temi: fromLines(form.cv.temi) } },
      });
      await load();
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Errore");
    } finally {
      setBusy(false);
    }
  }

  async function upload(file: File) {
    setPhotoMsg(null);
    if (file.size > 1_500_000) return setPhotoMsg("La foto supera 1,5 MB: scegline una più leggera.");
    try {
      const res = await fetch("/api/v1/medico/profilo/foto", { method: "POST", body: file, credentials: "same-origin" });
      const d = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new ApiError(res.status, "error", d.message ?? "Caricamento non riuscito.");
      await load();
      setPhotoVersion((v) => v + 1);
      setPhotoMsg("Foto aggiornata.");
    } catch (e) {
      setPhotoMsg(e instanceof Error ? e.message : "Caricamento non riuscito.");
    }
  }

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => {
    setSaved(false);
    setForm({ ...form, [k]: v });
  };
  const total = form.fee + fees.quota;
  return (
    <div className="space-y-8" data-testid="medico-profilo">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/medico" className="back-link">
          <ArrowLeft aria-hidden /> Portale
        </Link>
        {p.status === "verified" && p.slug ? (
          <Link href={`/secondo-parere/specialisti/${p.slug}`} className="link inline-flex min-h-11 items-center gap-1.5 font-semibold">
            Vedi il profilo pubblico <ExternalLink aria-hidden className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
      <header>
        <h1 className="area-title">Il tuo profilo pubblico</h1>
        <p className="area-lead">È quello che la persona legge prima di sceglierti. Scrivilo come lo diresti a un paziente: semplice, concreto, senza promesse.</p>
        {p.status !== "verified" ? <p className="chip mt-3 bg-cream text-warn">In verifica: comparirà sul sito dopo i controlli</p> : null}
      </header>

      <Condizioni p={p} onAccepted={(np) => setP(np)} />

      <section className="form-card" aria-labelledby="foto-titolo">
        <h2 id="foto-titolo" className="form-card-title">
          La tua foto
        </h2>
        <div className="mt-4 flex flex-wrap items-center gap-5">
          <span className="sp-scope" key={photoVersion}>
            <Avatar p={p} large />
          </span>
          <div className="space-y-2">
            <p className="form-card-text">Una foto tua, recente, a viso scoperto. JPEG, PNG o WEBP fino a 1,5 MB. Facoltativa: senza foto compaiono le tue iniziali.</p>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" id="foto-file" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
            <div className="flex flex-wrap gap-2">
              <label htmlFor="foto-file" className="btn btn-secondary cursor-pointer">
                <Camera aria-hidden className="h-5 w-5" /> {p.hasPhoto ? "Cambia la foto" : "Carica la foto"}
              </label>
              {p.hasPhoto ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={async () => {
                    await api("/api/v1/medico/profilo/foto", { method: "DELETE" });
                    await load();
                  }}
                >
                  <Trash2 aria-hidden className="h-5 w-5" /> Togli
                </button>
              ) : null}
            </div>
            {photoMsg ? (
              <p role="status" className="field-hint">
                {photoMsg}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <form onSubmit={save} className="space-y-8">
        <section className="form-card space-y-5" aria-labelledby="chi-titolo">
          <h2 id="chi-titolo" className="form-card-title">
            Chi sei
          </h2>
          <div>
            <label htmlFor="pf-bio" className="field-label">
              Presentazione
              <span className="field-hint block font-normal">Fino a 900 caratteri. Di che cosa ti occupi e come lavori.</span>
            </label>
            <textarea id="pf-bio" className="field-input" rows={5} maxLength={900} value={form.bio} onChange={(e) => set("bio", e.target.value)} />
            <p className="field-hint mt-1">{form.bio.length} / 900</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="pf-work" className="field-label">
                Dove lavori
              </label>
              <input id="pf-work" className="field-input" maxLength={140} value={form.workplace} onChange={(e) => set("workplace", e.target.value)} />
            </div>
            <div>
              <label htmlFor="pf-city" className="field-label">
                Città
              </label>
              <input id="pf-city" className="field-input" maxLength={80} value={form.city} onChange={(e) => set("city", e.target.value)} />
            </div>
          </div>
          <div className="max-w-[12rem]">
            <label htmlFor="pf-years" className="field-label">
              Anni di esperienza
            </label>
            <input id="pf-years" type="number" inputMode="numeric" min={0} max={60} className="field-input" value={form.years} onChange={(e) => set("years", Number(e.target.value) || 0)} />
          </div>
        </section>

        <section className="form-card space-y-5" aria-labelledby="cv-titolo">
          <h2 id="cv-titolo" className="form-card-title">
            Curriculum
          </h2>
          <p className="form-card-text">Una voce per riga, fino a 8 per gruppo.</p>
          {(
            [
              ["temi", "Temi di cui ti occupi", "Per esempio: aritmie, scompenso cardiaco"],
              ["formazione", "Formazione", "Laurea, specializzazione, master"],
              ["esperienze", "Esperienze", "Ospedali, ambulatori, ruoli"],
            ] as const
          ).map(([k, label, hint]) => (
            <div key={k}>
              <label htmlFor={`pf-${k}`} className="field-label">
                {label}
                <span className="field-hint block font-normal">{hint}</span>
              </label>
              <textarea id={`pf-${k}`} className="field-input" rows={4} value={form.cv[k]} onChange={(e) => set("cv", { ...form.cv, [k]: e.target.value })} />
            </div>
          ))}
        </section>

        <section className="form-card space-y-5" aria-labelledby="lavoro-titolo">
          <h2 id="lavoro-titolo" className="form-card-title">
            Come lavori
          </h2>
          <div>
            <label htmlFor="pf-fee" className="field-label">
              Il tuo onorario: {euro(form.fee)}
              <span className="field-hint block font-normal">
                Fra {euro(fees.min)} e {euro(fees.max)}. Lo fatturi tu. La persona paga {euro(total)}: il tuo onorario più {euro(fees.quota)} di servizio.
              </span>
            </label>
            <input id="pf-fee" type="range" min={fees.min} max={fees.max} step={500} className="w-full accent-[var(--color-teal)]" value={form.fee} onChange={(e) => set("fee", Number(e.target.value))} />
          </div>
          <fieldset>
            <legend className="field-label">Di solito rispondi entro</legend>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((d) => (
                <button key={d} type="button" aria-pressed={form.days === d} onClick={() => set("days", d)} className={`btn btn-sm min-w-[3.25rem] ${form.days === d ? "btn-primary" : "btn-secondary"}`}>
                  {d}
                </button>
              ))}
            </div>
            <p className="field-hint mt-2">giorni lavorativi. Per ogni caso puoi indicarne un altro quando accetti.</p>
          </fieldset>
          <div className="max-w-[16rem]">
            <label htmlFor="pf-cap" className="field-label">
              Richieste a settimana, al massimo
            </label>
            <input id="pf-cap" type="number" inputMode="numeric" min={1} max={50} className="field-input" value={form.cap} onChange={(e) => set("cap", Math.max(1, Math.min(50, Number(e.target.value) || 1)))} />
          </div>
          <label className="field-check">
            <input type="checkbox" checked={form.paused} onChange={(e) => set("paused", e.target.checked)} />
            <span>In pausa: il profilo resta visibile, ma non ricevi nuove richieste (ferie, periodi pieni).</span>
          </label>
        </section>

        {error ? (
          <p role="alert" className="field-error">
            {error}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="btn btn-primary btn-lg max-sm:w-full" disabled={busy}>
            {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : <Check aria-hidden className="h-5 w-5" />} Salva il profilo
          </button>
          {saved ? (
            <p role="status" className="font-semibold text-teal-deep">
              Salvato.
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}

/**
 * 6/12/2026: le condizioni per gli specialisti, accettate qui con versione e data (la verifica «contratto» si spunta
 * da sola). Finché il testo è una bozza lo diciamo apertamente.
 */
function Condizioni({ p, onAccepted }: { p: PhysicianDetail; onAccepted: (p: PhysicianDetail) => void }) {
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const current = p.contract?.version === CONDIZIONI_VERSIONE;
  return (
    <details className="form-card" open={!current} data-testid="medico-condizioni">
      <summary className="form-card-title flex min-h-11 cursor-pointer flex-wrap items-center gap-x-3 gap-y-1">
        Le condizioni per gli specialisti
        {current ? (
          <span className="chip bg-marker-soft text-teal-deep">
            <Check aria-hidden className="h-4 w-4" /> Accettate il {new Date(p.contract!.acceptedAt).toLocaleDateString("it-IT")}
          </span>
        ) : (
          <span className="chip bg-cream text-warn">Da accettare</span>
        )}
      </summary>
      {CONDIZIONI_BOZZA ? <p className="meta mt-3">Bozza: il testo definitivo arriverà dopo la revisione legale, e ti chiederemo di rileggerlo.</p> : null}
      <dl className="mt-4 grid gap-3 text-[1.0625rem]">
        {CONDIZIONI.map((c) => (
          <div key={c.titolo}>
            <dt className="font-bold text-ink">{c.titolo}</dt>
            <dd className="mt-0.5 text-ink-soft">{c.testo}</dd>
          </div>
        ))}
      </dl>
      {!current ? (
        <div className="mt-5 space-y-3">
          <label className="field-check">
            <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
            <span>Ho letto e accetto queste condizioni.</span>
          </label>
          {err ? <p role="alert" className="field-error">{err}</p> : null}
          <button
            type="button"
            className="btn btn-primary max-sm:w-full"
            disabled={!ok || busy}
            data-testid="medico-accetta-condizioni"
            onClick={async () => {
              setBusy(true);
              setErr(null);
              try {
                const r = await api<{ profile: PhysicianDetail }>("/api/v1/medico/contratto", { method: "POST", body: { version: CONDIZIONI_VERSIONE, accetto: true } });
                onAccepted(r.profile);
              } catch (e) {
                setErr(e instanceof Error ? e.message : "Non riuscito.");
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : <Check aria-hidden className="h-5 w-5" />} Accetto le condizioni
          </button>
        </div>
      ) : null}
    </details>
  );
}
