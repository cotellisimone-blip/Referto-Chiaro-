"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { ArrowLeft, ArrowRight, BadgeCheck, CalendarClock, FileText, HelpCircle, Loader2, Lock, MessageSquareText, Paperclip, PenLine, Route, UserRound, X } from "lucide-react";
import { api, formatDateTime } from "@/components/area/api";
import { CaseDocument, eventDetail, SimulationNotice, type CaseRow } from "@/components/area/cases";
import { Avatar } from "@/components/secondo-parere/parts";
import type { CaseAttachment, CaseEvent, PhysicianRow } from "@/domain/cases/repository";
import type { ExtractedDocument } from "@/domain/extraction/schema";
import { LIMITI_DEFAULT, PARTI, partiDaSistemare, type Parere } from "@/domain/secondo-parere/parere";
import type { PublicPhysician } from "@/domain/secondo-parere/pubblico";
import { AppointmentList, type PhysicianAppointmentRow } from "./appointments";

/**
 * Il portale dello specialista (6/12/2026): i casi da leggere, da smistare (per i medici del gruppo), il parere in
 * cinque parti, il chiarimento, il profilo pubblico con la foto caricata dal medico, le domande e risposte da approvare.
 * Tutto protetto da ruolo + 2FA nelle API.
 */

type CaseWithRole = CaseRow & { role: "specialist" | "triage" };

const DOCTOR_STATUS: Record<string, { label: string; cls: string }> = {
  triage: { label: "Da smistare", cls: "bg-cream text-warn" },
  submitted: { label: "Da leggere", cls: "bg-cream text-warn" },
  "info-requested": { label: "Attendi documenti", cls: "bg-mist text-muted" },
  accepted: { label: "Accettato", cls: "bg-mist text-teal-deep" },
  declined: { label: "Rifiutato", cls: "bg-mist text-muted" },
  answered: { label: "Parere firmato", cls: "bg-marker-soft text-teal-deep" },
  closed: { label: "Chiuso", cls: "bg-mist text-muted" },
};

function DoctorCaseChip({ c }: { c: CaseRow }) {
  const s = c.status === "accepted" && c.awaitingPayment ? { label: "Attendi il pagamento", cls: "bg-mist text-muted" } : c.status === "accepted" ? { label: "Da scrivere", cls: "bg-cream text-warn" } : c.status === "answered" && c.followupQuestion && !c.followupAnswer ? { label: "Chiarimento da dare", cls: "bg-cream text-warn" } : DOCTOR_STATUS[c.status] ?? { label: c.status, cls: "bg-mist text-muted" };
  return <span className={`chip shrink-0 ${s.cls}`}>{s.label}</span>;
}

const fmtDay = (iso: string) => new Date(iso).toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "short" });
const euro = (c: number) => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100);

function daFare(c: CaseWithRole) {
  return c.status === "triage" || c.status === "submitted" || (c.status === "accepted" && !c.awaitingPayment) || (c.status === "answered" && Boolean(c.followupQuestion) && !c.followupAnswer);
}

export function PhysicianDashboard() {
  const [data, setData] = useState<{ cases: CaseWithRole[]; physician: PhysicianRow } | null>(null);
  const [pending, setPending] = useState(false);
  const [appointments, setAppointments] = useState<PhysicianAppointmentRow[]>([]);
  const [drafts, setDrafts] = useState<{ id: string; title: string; question: string; answer: string }[]>([]);
  const [incassi, setIncassi] = useState<Incassi | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    api<{ cases: CaseWithRole[]; physician: PhysicianRow }>("/api/v1/medico/casi")
      .then(setData)
      .catch((e) => (e?.code === "not-verified" ? setPending(true) : setError(e.message)));
    api<{ appointments: PhysicianAppointmentRow[] }>("/api/v1/medico/appuntamenti").then((r) => setAppointments(r.appointments)).catch(() => {});
    api<{ drafts: typeof drafts }>("/api/v1/medico/domande").then((r) => setDrafts(r.drafts)).catch(() => {});
    api<Incassi>("/api/v1/medico/incassi").then(setIncassi).catch(() => {});
  }, []);
  if (pending)
    return (
      <div className="space-y-8">
        <header>
          <p className="eyebrow">Portale dello specialista</p>
          <h1 className="area-title mt-3">Il tuo profilo è in verifica</h1>
          <p className="area-lead">Controlliamo l’iscrizione all’Albo, l’assicurazione professionale e prepariamo il contratto. Intanto completa il profilo pubblico: curriculum, foto, onorario e tempi. Ti scriviamo appena è tutto pronto.</p>
        </header>
        <Link href="/medico/profilo" className="btn btn-primary btn-lg max-sm:w-full">
          <UserRound aria-hidden className="h-5 w-5" /> Completa il tuo profilo
        </Link>
      </div>
    );
  if (error) return <p role="alert" className="field-error">{error}</p>;
  if (!data) return <div className="h-48 animate-pulse rounded-[var(--radius-lg)] bg-mist" aria-busy="true" />;
  const p = data.physician;
  const triage = data.cases.filter((c) => c.role === "triage");
  const mine = data.cases.filter((c) => c.role === "specialist");
  // 6/12/2026: prima ciò che scade prima (parere da scrivere con data), poi il resto in ordine di arrivo.
  const todo = mine.filter(daFare).sort((a, b) => (a.dueAt && a.status === "accepted" ? new Date(a.dueAt).getTime() : Infinity) - (b.dueAt && b.status === "accepted" ? new Date(b.dueAt).getTime() : Infinity));
  const waiting = mine.filter((c) => !daFare(c) && ["info-requested", "accepted"].includes(c.status));
  const done = mine.filter((c) => !daFare(c) && !["info-requested", "accepted"].includes(c.status));
  return (
    <div className="space-y-10 sm:space-y-12" data-testid="portale-medico">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{p.kind === "triage" ? "Portale · smistamento" : "Portale dello specialista"}</p>
          <h1 className="area-title mt-3">{[p.title, p.fullName].filter(Boolean).join(" ")}</h1>
          <p className="area-lead">
            {p.specialty}
            {p.isExample ? " · profilo di esempio" : p.registrationRef ? ` · ${p.registrationRef}` : ""}
          </p>
        </div>
        <Link href="/medico/profilo" className="btn btn-secondary max-sm:w-full" data-testid="medico-profilo-link">
          <UserRound aria-hidden className="h-5 w-5" /> Il mio profilo pubblico
        </Link>
      </header>
      <SimulationNotice />
      {p.kind === "specialist" ? <Riepilogo todo={todo} done={done} incassi={incassi} /> : null}
      {p.kind === "triage" || triage.length ? <CaseList title="Da smistare" lead="Richieste senza specialista scelto: leggi e affida ciascuna allo specialista più adatto." cases={triage} empty="Nessuna richiesta da smistare." /> : null}
      {p.kind === "specialist" ? (
        <>
          <CaseList title="Da fare" lead="Leggi, accetta indicando i giorni, scrivi il parere, rispondi ai chiarimenti." cases={todo} empty="Nessun caso in attesa di te." />
          <CaseList title="In attesa della persona" lead="Documenti richiesti o pagamento non ancora fatto." cases={waiting} empty="Niente in attesa." />
        </>
      ) : null}
      {drafts.length ? <QaDrafts drafts={drafts} onDone={(id) => setDrafts((d) => d.filter((x) => x.id !== id))} /> : null}
      {appointments.length ? <AppointmentList appointments={appointments} /> : null}
      {p.kind === "specialist" ? <CaseList title="Conclusi" cases={done} empty="Nessun caso concluso." /> : null}
      {p.kind === "specialist" && incassi ? <Onorari incassi={incassi} /> : null}
    </div>
  );
}

function CaseList({ title, lead, cases, empty }: { title: string; lead?: string; cases: CaseWithRole[]; empty: string }) {
  return (
    <section aria-label={title}>
      <h2 className="area-h2">
        {title} {cases.length ? <span className="meta">({cases.length})</span> : null}
      </h2>
      {lead ? <p className="meta mt-1.5">{lead}</p> : null}
      {cases.length === 0 ? (
        <p className="empty-note mt-4">{empty}</p>
      ) : (
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {cases.map((c) => (
            <li key={c.id} className="card flex flex-col p-5 sm:p-6" data-testid="medico-caso">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                <div className="min-w-0">
                  <p className="text-lg font-bold leading-snug text-ink">{c.specialty}</p>
                  <p className="meta mt-1">Ricevuto il {formatDateTime(c.createdAt)}</p>
                  {c.dueAt && c.status === "accepted" && !c.awaitingPayment ? <Scadenza dueAt={c.dueAt} /> : null}
                </div>
                <DoctorCaseChip c={c} />
              </div>
              <p className="mt-3 line-clamp-2 text-[1.0625rem] text-ink-soft">{c.question}</p>
              <Link href={`/medico/casi/${c.id}`} className="btn btn-secondary btn-sm mt-5 self-start max-sm:w-full">
                Apri il caso <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function QaDrafts({ drafts, onDone }: { drafts: { id: string; title: string; question: string; answer: string }[]; onDone: (id: string) => void }) {
  return (
    <section aria-labelledby="qa-bozze">
      <h2 id="qa-bozze" className="area-h2">
        Domande e risposte da approvare
      </h2>
      <p className="meta mt-1.5">Versioni anonime di tuoi pareri, con il permesso della persona. Compaiono sul sito con il tuo nome solo se le approvi.</p>
      <ul className="mt-5 grid gap-4">
        {drafts.map((d) => (
          <li key={d.id} className="card p-5 sm:p-6">
            <p className="text-lg font-bold">{d.title}</p>
            <p className="mt-2 text-[1.0625rem] text-ink-soft">{d.question}</p>
            <p className="mt-2 text-[1.0625rem]">{d.answer}</p>
            <button
              type="button"
              className="btn btn-primary btn-sm mt-4"
              onClick={async () => {
                await api(`/api/v1/medico/domande/${d.id}`, { method: "POST", body: {} });
                onDone(d.id);
              }}
            >
              <BadgeCheck aria-hidden className="h-4 w-4" /> Approvo, con il mio nome
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

const EVENT: Record<string, string> = {
  paid: "Pagamento registrato",
  submitted: "Richiesta inviata",
  assigned: "Affidata",
  "info-requested": "Documenti richiesti",
  "info-replied": "La persona ha risposto",
  accepted: "Accettato",
  declined: "Rifiutato",
  answered: "Parere firmato",
  "followup-asked": "Domanda di chiarimento",
  "followup-answered": "Chiarimento dato",
  withdrawn: "Ritirata dalla persona",
  closed: "Chiusa dalla persona",
};

type View = { case: CaseRow; role: "specialist" | "triage"; events: CaseEvent[]; attachments: (CaseAttachment & { extracted: ExtractedDocument | null })[] };

const VUOTO: Parere = { domanda: "", documenti: "", valutazione: "", perIlTuoMedico: "", limiti: LIMITI_DEFAULT };

export function PhysicianCase({ caseId }: { caseId: string }) {
  const [data, setData] = useState<View | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => api<View>(`/api/v1/medico/casi/${caseId}`).then(setData).catch((e) => setError(e.message)), [caseId]);
  useEffect(() => {
    load();
  }, [load]);
  async function act(body: unknown) {
    setBusy(true);
    setError(null);
    try {
      await api(`/api/v1/medico/casi/${caseId}`, { method: "POST", body });
      await load();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Errore");
      return false;
    } finally {
      setBusy(false);
    }
  }
  if (error && !data) return <p role="alert" className="field-error">{error}</p>;
  if (!data) return <div className="h-64 animate-pulse rounded-[var(--radius-lg)] bg-mist" aria-busy="true" />;
  const c = data.case;
  const docOpen = ["triage", "submitted", "info-requested", "accepted"].includes(c.status) || (c.status === "answered" && Boolean(c.followupQuestion) && !c.followupAnswer);
  const docs = data.attachments;
  return (
    <div className="space-y-6 sm:space-y-8" data-testid="medico-caso-dettaglio">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/medico" className="back-link">
          <ArrowLeft aria-hidden /> Tutti i casi
        </Link>
        <DoctorCaseChip c={c} />
      </div>
      <header>
        <h1 className="area-title">
          <span className="whitespace-nowrap">{data.role === "triage" ? "Da smistare ·" : "Caso ·"}</span> {c.specialty}
        </h1>
        <p className="area-lead">
          Ricevuto il {formatDateTime(c.createdAt)}. Ogni apertura dei documenti viene registrata.
          {c.feeCents && data.role === "specialist" ? ` Il tuo onorario: ${euro(c.feeCents)}.` : ""}
        </p>
      </header>
      {c.isSimulated ? <SimulationNotice /> : null}
      {error ? (
        <p role="alert" className="field-error">
          {error}
        </p>
      ) : null}
      <div className={clsx("grid gap-6", docOpen ? "lg:grid-cols-2 lg:items-start lg:gap-x-10" : "max-w-[52rem]")}>
        <div className="min-w-0 space-y-6">
          <Racconto c={c} />
          {data.role === "triage" && c.status === "triage" ? <Smista caseId={caseId} specialtySlug={c.specialtySlug} busy={busy} act={act} /> : null}
          {data.role === "specialist" && c.status === "submitted" ? <Decidi c={c} busy={busy} act={act} /> : null}
          {data.role === "specialist" && c.status === "info-requested" ? (
            <p className="callout">
              <span className="callout-text">Hai chiesto: «{c.infoRequest}». Aspettiamo la risposta della persona: il caso torna da leggere appena arriva.</span>
            </p>
          ) : null}
          {data.role === "specialist" && c.status === "accepted" && c.awaitingPayment ? (
            <p className="callout">
              <span className="callout-text">Hai accettato: la persona vede onorario, quota e i {c.responseDays} giorni lavorativi. Potrai firmare il parere appena il pagamento risulta registrato.</span>
            </p>
          ) : null}
          {data.role === "specialist" && c.status === "accepted" && !c.awaitingPayment ? <Scrivi caseId={caseId} c={c} busy={busy} act={act} /> : null}
          {c.opinion ? <ParereFirmato c={c} /> : null}
          {c.followupQuestion ? <Chiarimento c={c} busy={busy} act={act} /> : null}
          {c.declineReason ? (
            <section className="form-card">
              <h2 className="form-card-title">Caso rifiutato</h2>
              <p className="form-card-text">{c.declineReason}</p>
            </section>
          ) : null}
        </div>
        <aside aria-label="Documenti della persona" className="min-w-0 space-y-4 lg:sticky lg:top-28">
          <h2 className="area-h3 flex items-center gap-2">
            <Paperclip aria-hidden className="h-5 w-5 shrink-0 text-teal" /> Documenti ({docs.length})
          </h2>
          {!docOpen ? (
            <p className="empty-note flex items-start gap-3">
              <Lock aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
              <span>I documenti non sono più consultabili: l’accesso si chiude quando il caso è concluso.</span>
            </p>
          ) : (
            docs.map((a) => (
              <details key={a.id} className="card p-4" open={docs.length === 1}>
                <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-bold">
                  <FileText aria-hidden className="h-5 w-5 shrink-0 text-teal" /> {a.title}
                  {a.synthetic ? <span className="meta font-normal">· esempio</span> : null}
                  {a.addedAfterRequest ? <span className="meta font-normal">· aggiunto dopo</span> : null}
                </summary>
                <div className="mt-3">{a.extracted ? <CaseDocument document={{ title: a.title, extracted: a.extracted }} /> : a.summary ? <p className="text-[1.0625rem] text-ink-soft">{a.summary}</p> : <p className="meta">Contenuto non disponibile in anteprima.</p>}</div>
              </details>
            ))
          )}
        </aside>
      </div>
      <section aria-labelledby="m-storico" className="side-card">
        <h2 id="m-storico" className="side-card-title">
          Storico
        </h2>
        <ol className="timeline mt-4">
          {data.events.map((e) => {
            const label = EVENT[e.kind] ?? e.kind;
            const detail = eventDetail(label, e.detail);
            return (
              <li key={e.id}>
                <span className="timeline-when">{label}</span>
                {formatDateTime(e.createdAt)}
                {detail ? ` · ${detail}` : ""}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

function Racconto({ c }: { c: CaseRow }) {
  return (
    <section className="form-card" aria-labelledby="m-racconto">
      <div className="form-card-head">
        <span aria-hidden className="tile-ico tile-ico-sm">
          <MessageSquareText />
        </span>
        <h2 id="m-racconto" className="form-card-title">
          Il racconto della persona
        </h2>
      </div>
      {c.story ? (
        <dl className="mt-3 grid gap-4 text-[1.0625rem]">
          <div>
            <dt className="font-bold">Che cosa le hanno detto</dt>
            <dd className="mt-1 whitespace-pre-wrap text-ink-soft">{c.story.detto}</dd>
          </div>
          {c.story.proposto ? (
            <div>
              <dt className="font-bold">Che cosa le hanno proposto</dt>
              <dd className="mt-1 whitespace-pre-wrap text-ink-soft">{c.story.proposto}</dd>
            </div>
          ) : null}
          {c.story.farmaci ? (
            <div>
              <dt className="font-bold">Farmaci</dt>
              <dd className="mt-1 whitespace-pre-wrap text-ink-soft">{c.story.farmaci}</dd>
            </div>
          ) : null}
          <div>
            <dt className="font-bold">Le sue domande</dt>
            <dd className="mt-1">
              <ol className="list-decimal space-y-1 pl-6 text-ink">
                {c.story.domande.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ol>
            </dd>
          </div>
          {c.infoReply ? (
            <div>
              <dt className="font-bold">Risposta alla tua richiesta</dt>
              <dd className="mt-1 whitespace-pre-wrap text-ink-soft">{c.infoReply}</dd>
            </div>
          ) : null}
          {c.triageNote ? (
            <div>
              <dt className="font-bold">Nota di chi ha smistato</dt>
              <dd className="mt-1 whitespace-pre-wrap text-ink-soft">{c.triageNote}</dd>
            </div>
          ) : null}
        </dl>
      ) : (
        <p className="form-card-body whitespace-pre-wrap text-ink">{c.question}</p>
      )}
    </section>
  );
}

function Smista({ specialtySlug, busy, act }: { caseId: string; specialtySlug: string | null; busy: boolean; act: (b: unknown) => Promise<boolean> }) {
  const [list, setList] = useState<PublicPhysician[]>([]);
  const [chosen, setChosen] = useState("");
  const [note, setNote] = useState("");
  useEffect(() => {
    api<{ specialists: PublicPhysician[] }>("/api/v1/medico/specialisti").then((r) => setList(r.specialists.filter((p) => !p.paused))).catch(() => {});
  }, []);
  const sorted = [...list].sort((a, b) => Number(b.specialtySlug === specialtySlug) - Number(a.specialtySlug === specialtySlug));
  return (
    <section className="form-card form-card-accent" aria-labelledby="m-smista" data-testid="medico-smista">
      <h2 id="m-smista" className="form-card-title flex items-center gap-2">
        <Route aria-hidden className="h-6 w-6 text-teal" /> A chi lo affidi?
      </h2>
      <p className="form-card-text">La persona ha scelto «Scegliete voi». Prima di pagare vedrà nome, onorario e tempi dello specialista.</p>
      <div className="mt-4 grid gap-2" role="radiogroup" aria-label="Specialista">
        {sorted.map((p) => (
          <label key={p.id} className={`card sp-scope flex cursor-pointer items-center gap-3 p-3 ${chosen === p.id ? "border-teal ring-2 ring-teal/40" : ""}`}>
            <input type="radio" name="specialista" className="sr-only" checked={chosen === p.id} onChange={() => setChosen(p.id)} />
            <Avatar p={p} />
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{p.displayName}</span>
              <span className="block text-[0.9375rem] text-muted">
                {p.specialty} · {euro(p.feeCents)} · {p.responseDays} gg
              </span>
            </span>
          </label>
        ))}
      </div>
      <label htmlFor="m-nota" className="field-label mt-4">
        Nota per lo specialista (facoltativa)
      </label>
      <textarea id="m-nota" className="field-input" rows={2} maxLength={400} value={note} onChange={(e) => setNote(e.target.value)} />
      <button type="button" disabled={busy || !chosen} onClick={() => act({ kind: "assign", specialistId: chosen, note })} className="btn btn-primary btn-lg mt-5 w-full sm:w-auto">
        <Route aria-hidden className="h-5 w-5" /> Affida il caso
      </button>
    </section>
  );
}

function Decidi({ c, busy, act }: { c: CaseRow; busy: boolean; act: (b: unknown) => Promise<boolean> }) {
  const [days, setDays] = useState(c.responseDays ?? 3);
  const [mode, setMode] = useState<"none" | "info" | "decline">("none");
  const [text, setText] = useState("");
  return (
    <section className="form-card form-card-accent" aria-labelledby="m-presa" data-testid="medico-decidi">
      <h2 id="m-presa" className="form-card-title">
        Accetti il caso?
      </h2>
      <p className="form-card-text">La persona paga solo dopo il tuo sì, e da quel momento corrono i giorni che indichi. Se ti manca un documento, chiedilo prima di accettare.</p>
      <fieldset className="mt-4">
        <legend className="field-label">Rispondo entro</legend>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((d) => (
            <button key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d)} className={`btn btn-sm min-w-[3.25rem] ${days === d ? "btn-primary" : "btn-secondary"}`}>
              {d}
            </button>
          ))}
        </div>
        <p className="field-hint mt-2">giorni lavorativi dal pagamento.</p>
      </fieldset>
      <button type="button" disabled={busy} onClick={() => act({ kind: "accept", responseDays: days })} className="btn btn-primary btn-lg mt-5 w-full sm:w-auto" data-testid="medico-accetta">
        <BadgeCheck aria-hidden className="h-5 w-5" /> Accetto, rispondo entro {days} {days === 1 ? "giorno" : "giorni"}
      </button>
      <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
        <button type="button" className="btn btn-secondary btn-sm" aria-expanded={mode === "info"} onClick={() => setMode(mode === "info" ? "none" : "info")}>
          <HelpCircle aria-hidden className="h-4 w-4" /> Mi serve un documento
        </button>
        <button type="button" className="btn btn-secondary btn-sm" aria-expanded={mode === "decline"} onClick={() => setMode(mode === "decline" ? "none" : "decline")}>
          <X aria-hidden className="h-4 w-4" /> Non è un caso per me
        </button>
      </div>
      {mode !== "none" ? (
        <form
          className="mt-4"
          onSubmit={async (e) => {
            e.preventDefault();
            if (await act(mode === "info" ? { kind: "request-info", request: text } : { kind: "decline", reason: text })) setText("");
          }}
        >
          <label htmlFor="m-testo" className="field-label">
            {mode === "info" ? "Che cosa ti serve?" : "Perché non è un caso per te?"}
            <span className="field-hint block font-normal">Almeno 10 caratteri. La persona lo legge così com’è{mode === "decline" ? " e non paga nulla" : ""}.</span>
          </label>
          <textarea id="m-testo" className="field-input" rows={3} minLength={10} maxLength={mode === "info" ? 800 : 600} required value={text} onChange={(e) => setText(e.target.value)} />
          <button type="submit" disabled={busy || text.trim().length < 10} className="btn btn-secondary mt-3 max-sm:w-full">
            {mode === "info" ? "Chiedi il documento" : "Rifiuta il caso"}
          </button>
        </form>
      ) : null}
    </section>
  );
}

function Scrivi({ caseId, c, busy, act }: { caseId: string; c: CaseRow; busy: boolean; act: (b: unknown) => Promise<boolean> }) {
  const key = `cp-parere-${caseId}`;
  const [p, setP] = useState<Parere>(() => {
    if (typeof window === "undefined") return VUOTO;
    try {
      return { ...VUOTO, ...(JSON.parse(localStorage.getItem(key) ?? "{}") as Partial<Parere>) };
    } catch {
      return VUOTO;
    }
  });
  const [confirm, setConfirm] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(p));
    } catch {
      /* niente */
    }
  }, [key, p]);
  const bad = partiDaSistemare(p);
  return (
    <form
      className="form-card form-card-accent"
      data-testid="medico-scrivi"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await act({ kind: "answer", opinion: p, confirmResponsibility: confirm })) localStorage.removeItem(key);
      }}
    >
      <h2 className="form-card-title flex items-center gap-2">
        <PenLine aria-hidden className="h-6 w-6 text-teal" /> Scrivi il parere
      </h2>
      <p className="form-card-text">
        Cinque parti, sempre le stesse: la persona sa dove trovare la risposta.{c.dueAt ? ` Da firmare entro ${fmtDay(c.dueAt)}.` : ""} La bozza resta salvata su questo dispositivo. Dopo la firma il testo non si modifica più.
      </p>
      <div className="mt-5 space-y-5">
        {PARTI.map((part, i) => {
          const len = p[part.key].trim().length;
          return (
            <div key={part.key}>
              <label htmlFor={`m-${part.key}`} className="field-label">
                {i + 1}. {part.titolo}
                <span className="field-hint block font-normal">{part.aiuto}</span>
              </label>
              <textarea id={`m-${part.key}`} className="field-input" rows={part.key === "valutazione" ? 8 : 3} maxLength={part.max} value={p[part.key]} onChange={(e) => setP({ ...p, [part.key]: e.target.value })} aria-invalid={len > 0 && bad.includes(part.key)} />
              <p className={`field-hint mt-1 ${len > 0 && len < part.min ? "text-warn" : ""}`}>
                {len} / almeno {part.min} caratteri
              </p>
            </div>
          );
        })}
      </div>
      <label className="field-check mt-4">
        <input type="checkbox" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} required />
        <span>Confermo che questo parere è scritto da me, sulla base dei documenti forniti, sotto la mia responsabilità professionale.</span>
      </label>
      <button type="submit" disabled={busy || !confirm || bad.length > 0} className="btn btn-primary btn-lg mt-5 w-full sm:w-auto" data-testid="medico-firma">
        {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : <PenLine aria-hidden className="h-5 w-5" />} Firma e invia il parere
      </button>
    </form>
  );
}

function ParereFirmato({ c }: { c: CaseRow }) {
  return (
    <section className="form-card form-card-accent" aria-labelledby="m-firmato">
      <div className="form-card-head">
        <span aria-hidden className="tile-ico tile-ico-sm">
          <BadgeCheck />
        </span>
        <h2 id="m-firmato" className="form-card-title">
          Parere firmato
        </h2>
      </div>
      <dl className="mt-3 grid gap-3 text-[1.0625rem]">
        {PARTI.map((part) => (
          <div key={part.key}>
            <dt className="font-bold">{part.titolo}</dt>
            <dd className="mt-1 whitespace-pre-wrap text-ink-soft">{c.opinion?.[part.key]}</dd>
          </div>
        ))}
      </dl>
      <p className="meta mt-4 border-t border-line pt-4">
        {c.answeredAt ? `${formatDateTime(c.answeredAt)} · ` : ""}impronta <span className="tabular font-mono">{c.answerHash?.slice(0, 12)}</span>
      </p>
    </section>
  );
}

function Chiarimento({ c, busy, act }: { c: CaseRow; busy: boolean; act: (b: unknown) => Promise<boolean> }) {
  const [text, setText] = useState("");
  return (
    <section className="form-card" aria-labelledby="m-chiarimento" data-testid="medico-chiarimento">
      <h2 id="m-chiarimento" className="form-card-title flex items-center gap-2">
        <CalendarClock aria-hidden className="h-6 w-6 text-teal" /> Domanda di chiarimento
      </h2>
      <p className="mt-3 whitespace-pre-wrap text-[1.0625rem] text-ink">{c.followupQuestion}</p>
      {c.followupAnswer ? (
        <p className="mt-3 whitespace-pre-wrap border-t border-line pt-3 text-[1.0625rem] text-ink-soft">{c.followupAnswer}</p>
      ) : (
        <form
          className="mt-4"
          onSubmit={async (e) => {
            e.preventDefault();
            await act({ kind: "followup-answer", answer: text });
          }}
        >
          <label htmlFor="m-risposta" className="field-label">
            La tua risposta
          </label>
          <textarea id="m-risposta" className="field-input" rows={4} minLength={20} maxLength={2000} required value={text} onChange={(e) => setText(e.target.value)} />
          <button type="submit" className="btn btn-primary mt-3" disabled={busy || text.trim().length < 20}>
            Invia il chiarimento
          </button>
        </form>
      )}
    </section>
  );
}

// ---------- 6/12/2026: scadenze, riepilogo e onorari ----------

type Incassi = { payouts: { id: string; feeCents: number; status: "maturato" | "pagato" | "annullato"; payableFrom: string; paidAt: string | null; createdAt: string; isSimulated: boolean }[]; connect: boolean; linked: boolean };

/** Quanto manca alla data promessa: verde oltre i due giorni, giallo domani o oggi, rosso se è passata. */
function Scadenza({ dueAt }: { dueAt: string }) {
  const [now] = useState(() => Date.now());
  const ms = new Date(dueAt).getTime() - now;
  const ore = ms / 3_600_000;
  const testo = ms < 0 ? "Scaduto: il caso si chiude con il rimborso" : ore < 24 ? "Scade entro oggi" : ore < 48 ? "Scade domani" : `Entro ${fmtDay(dueAt)}`;
  const cls = ms < 0 ? "bg-danger/10 text-danger" : ore < 48 ? "bg-cream text-warn" : "bg-marker-soft text-teal-deep";
  return (
    <p className={`chip mt-2 ${cls}`} data-testid="medico-scadenza">
      <CalendarClock aria-hidden className="h-4 w-4" /> {testo}
    </p>
  );
}

function Riepilogo({ todo, done, incassi }: { todo: CaseWithRole[]; done: CaseWithRole[]; incassi: Incassi | null }) {
  const [now] = useState(() => Date.now());
  const urgenti = todo.filter((c) => c.status === "accepted" && c.dueAt && new Date(c.dueAt).getTime() - now < 48 * 3_600_000).length;
  const voti = done.map((c) => c.rating).filter((r): r is number => typeof r === "number");
  const media = voti.length ? (voti.reduce((a, b) => a + b, 0) / voti.length).toLocaleString("it-IT", { maximumFractionDigits: 1 }) : "—";
  const mese = new Date(now).toISOString().slice(0, 7);
  const delMese = (incassi?.payouts ?? []).filter((x) => x.status !== "annullato" && x.createdAt.slice(0, 7) === mese).reduce((t, x) => t + x.feeCents, 0);
  const voci: [string, string, boolean][] = [
    ["Da fare", String(todo.length), false],
    ["Scadono entro 2 giorni", String(urgenti), urgenti > 0],
    ["Onorari del mese", euro(delMese), false],
    ["Voto medio", voti.length ? `${media} su 5` : "—", false],
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Il tuo riepilogo" data-testid="medico-riepilogo">
      {voci.map(([k, v, warn]) => (
        <div key={k} className={clsx("card p-4", warn && "border-warn/50")}>
          <dt className="meta">{k}</dt>
          <dd className={clsx("tabular mt-1 text-2xl font-bold", warn ? "text-warn" : "text-ink")}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Onorari({ incassi }: { incassi: Incassi }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const daPagare = incassi.payouts.filter((x) => x.status === "maturato").reduce((t, x) => t + x.feeCents, 0);
  const pagati = incassi.payouts.filter((x) => x.status === "pagato").reduce((t, x) => t + x.feeCents, 0);
  return (
    <section aria-labelledby="onorari-titolo" data-testid="medico-onorari">
      <h2 id="onorari-titolo" className="area-h2">
        I tuoi onorari
      </h2>
      <p className="meta mt-1.5">Maturano alla firma del parere e si pagano dopo i sette giorni del chiarimento. La quota di servizio non viene trattenuta dal tuo onorario.</p>
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:max-w-md">
        <div className="card p-4">
          <dt className="meta">In arrivo</dt>
          <dd className="tabular mt-1 text-xl font-bold">{euro(daPagare)}</dd>
        </div>
        <div className="card p-4">
          <dt className="meta">Già pagati</dt>
          <dd className="tabular mt-1 text-xl font-bold">{euro(pagati)}</dd>
        </div>
      </dl>
      {incassi.connect ? (
        incassi.linked ? (
          <p className="meta mt-3">Il tuo conto per gli onorari è collegato.</p>
        ) : (
          <div className="mt-4">
            {err ? <p role="alert" className="field-error mb-2">{err}</p> : null}
            <button
              type="button"
              className="btn btn-secondary max-sm:w-full"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                setErr(null);
                try {
                  const r = await api<{ url: string }>("/api/v1/medico/incassi", { method: "POST" });
                  window.location.assign(r.url);
                } catch (e) {
                  setErr(e instanceof Error ? e.message : "Non riuscito.");
                  setBusy(false);
                }
              }}
            >
              Collega il conto per ricevere gli onorari
            </button>
          </div>
        )
      ) : (
        <p className="meta mt-3">Per ora gli onorari arrivano con bonifico, ogni mese.</p>
      )}
    </section>
  );
}
