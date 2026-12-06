"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarClock, CreditCard, FileText, Loader2, Lock, MessageSquareText, Paperclip, Plus, Star, Stethoscope } from "lucide-react";
import { api, formatDateTime } from "./api";
import { SimulationCallout } from "./ui";
import { Facsimile } from "@/components/report/facsimile";
import { LetteraParere } from "@/components/secondo-parere/parts";
import type { ExtractedDocument } from "@/domain/extraction/schema";
import type { CaseAttachment, CaseEvent, CasePhysician, CaseRow as ServerCaseRow } from "@/domain/cases/repository";
import type { AccessoDocumenti } from "@/domain/cases/scadenze";
import { CHIARIMENTO_GIORNI } from "@/domain/secondo-parere/prezzi";

/**
 * L'area personale del secondo parere (6/12/2026): l'elenco delle richieste e il dettaglio di ognuna, con il percorso
 * nuovo: smistamento, richiesta di documenti, accettazione con la data, pagamento solo allora, parere in cinque parti,
 * domanda di chiarimento, permesso di pubblicare (facoltativo) e voto.
 */

export type CaseRow = ServerCaseRow & { physicianName?: string | null };

export const CASE_STATUS: Record<string, { label: string; tone: "muted" | "teal" | "sage" | "warn" | "danger" }> = {
  triage: { label: "Scelta dello specialista", tone: "teal" },
  submitted: { label: "In lettura", tone: "teal" },
  "info-requested": { label: "Ti chiede un documento", tone: "warn" },
  accepted: { label: "Accettata", tone: "teal" },
  declined: { label: "Non accettata", tone: "warn" },
  answered: { label: "Parere ricevuto", tone: "sage" },
  closed: { label: "Chiusa", tone: "muted" },
};

/** Va al checkout: interno (simulato) con il router, esterno (Stripe) con una navigazione piena. */
export function goToCheckout(router: ReturnType<typeof useRouter>, url: string) {
  if (url.startsWith("/")) router.push(url);
  else window.location.assign(url);
}

export function PaymentPending({
  payPath,
  label = "Completa il pagamento",
  title = "Pagamento in sospeso",
  text = "La richiesta è pronta ma non è ancora stata inviata al medico: lo sarà appena il pagamento risulta registrato.",
}: {
  payPath: string;
  label?: string;
  title?: string;
  text?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <section role="status" className="callout callout-warn" data-testid="caso-paga">
      <span aria-hidden className="callout-ico">
        <CreditCard />
      </span>
      <div className="min-w-0">
        <p className="callout-title">{title}</p>
        <p className="callout-text">{text}</p>
        {error ? (
          <p role="alert" className="field-error mt-3">
            {error}
          </p>
        ) : null}
        <button
          type="button"
          className="btn btn-primary mt-4 max-sm:w-full"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setError(null);
            try {
              const r = await api<{ checkoutUrl: string }>(payPath, { method: "POST", body: {} });
              goToCheckout(router, r.checkoutUrl);
            } catch (e) {
              setError(e instanceof Error ? e.message : "Errore");
              setBusy(false);
            }
          }}
        >
          {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null} {label}
        </button>
      </div>
    </section>
  );
}

export function CaseChip({ status, awaitingPayment = false }: { status: string; awaitingPayment?: boolean }) {
  const s = awaitingPayment && status === "accepted" ? { label: "Da pagare", tone: "warn" as const } : CASE_STATUS[status] ?? { label: status, tone: "muted" as const };
  const tone = { muted: "bg-mist text-muted", teal: "bg-mist text-teal-deep", sage: "bg-marker-soft text-teal-deep", warn: "bg-cream text-warn", danger: "bg-danger/10 text-danger" }[s.tone];
  return <span className={`chip ${tone}`}>{s.label}</span>;
}

export function SimulationNotice() {
  return (
    <SimulationCallout>
      In questa versione gli specialisti sono profili di esempio e nessun medico reale legge le richieste: serve a mostrare il percorso con documenti inventati. Il servizio vero parte con specialisti verificati, come spiegato in <Link href="/secondo-parere" className="link">Un secondo parere</Link>.
    </SimulationCallout>
  );
}

const fmtDay = (iso: string) => new Date(iso).toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });
const euro = (c: number) => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100);

/** Elenco delle richieste di secondo parere. La richiesta nuova si prepara nel modulo guidato. */
export function CasesPage() {
  const [cases, setCases] = useState<CaseRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    api<{ cases: CaseRow[] }>("/api/v1/area/casi").then((r) => setCases(r.cases)).catch((e) => setError(e.message));
  }, []);
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="area-title">I miei pareri</h1>
          <p className="area-lead">Le tue richieste di secondo parere a uno specialista. Paghi solo quando lo specialista accetta e ti dice entro quando risponde.</p>
        </div>
        <Link href="/area-personale/secondo-parere/nuovo" className="btn btn-primary btn-lg max-sm:w-full" data-track="parere-nuova-area">
          <Plus aria-hidden className="h-5 w-5" /> Nuova richiesta
        </Link>
      </div>
      <SimulationNotice />
      <section aria-labelledby="richieste-titolo">
        <h2 id="richieste-titolo" className="area-h2">
          Le tue richieste
        </h2>
        {error ? (
          <p role="alert" className="field-error mt-3">
            {error}
          </p>
        ) : null}
        {cases && cases.length === 0 ? (
          <p className="mt-3 text-[1.0625rem] text-muted" data-testid="casi-vuoti">
            Nessuna richiesta finora. <Link href="/area-personale/secondo-parere/nuovo" className="link font-semibold">Prepara la prima</Link>: inviarla è gratis.
          </p>
        ) : null}
        {!cases && !error ? <div className="mt-4 h-40 animate-pulse rounded-2xl bg-mist" aria-busy="true" /> : null}
        <ul className="mt-4 grid gap-4 md:grid-cols-2" aria-label="Richieste di secondo parere">
          {(cases ?? []).map((c) => (
            <li key={c.id} className="card flex flex-col p-5 sm:p-6" data-testid="caso-riga">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                <div>
                  <p className="area-h3">{c.specialty}</p>
                  <p className="meta mt-1">
                    {formatDateTime(c.createdAt)}
                    {c.physicianName ? ` · ${c.physicianName}` : c.status === "triage" ? " · scelta dello specialista in corso" : ""}
                  </p>
                </div>
                <CaseChip status={c.status} awaitingPayment={c.awaitingPayment} />
              </div>
              <p className="mt-3 line-clamp-2 text-[1.0625rem] text-ink-soft">{c.question}</p>
              {c.dueAt && c.status === "accepted" && !c.awaitingPayment ? <p className="meta mt-2">Parere entro {fmtDay(c.dueAt)}</p> : null}
              <div className="mt-auto pt-4">
                <Link href={`/area-personale/secondo-parere/${c.id}`} className="btn btn-secondary btn-sm">
                  Apri <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

type Detail = { case: CaseRow; events: CaseEvent[]; attachments: CaseAttachment[]; physician: CasePhysician | null; triage: CasePhysician | null; order: { id: string; status: string; amountCents: number } | null; accessi?: AccessoDocumenti[] };

const EVENT: Record<string, string> = {
  submitted: "Richiesta inviata",
  assigned: "Affidata a uno specialista",
  "info-requested": "Lo specialista chiede un documento",
  "info-replied": "Hai risposto",
  accepted: "Accettata",
  expired: "Chiusa per tempo scaduto",
  paid: "Pagamento registrato",
  declined: "Non accettata",
  answered: "Parere firmato",
  "followup-asked": "Domanda di chiarimento",
  "followup-answered": "Chiarimento ricevuto",
  withdrawn: "Ritirata",
  closed: "Chiusa",
};

/** I sei momenti della richiesta, per la barra di avanzamento. */
const TAPPE = ["Inviata", "Specialista", "Accettata", "Pagata", "Parere"] as const;
function tappa(c: CaseRow): number {
  if (c.status === "answered" || c.status === "closed") return 5;
  if (c.status === "accepted") return c.awaitingPayment ? 3 : 4;
  if (c.status === "submitted" || c.status === "info-requested") return 2;
  return 1;
}

/** Dettaglio di una richiesta: avanzamento, racconto, documenti, azioni del momento e parere firmato. */
export function CaseDetail({ caseId }: { caseId: string }) {
  const [data, setData] = useState<Detail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async () => {
    try {
      setData(await api<Detail>(`/api/v1/area/casi/${caseId}`));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Errore");
    }
  }, [caseId]);
  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = async () => {
      try {
        const r = await api<Detail>(`/api/v1/area/casi/${caseId}`);
        if (!alive) return;
        setData(r);
        const waiting = ["triage", "submitted"].includes(r.case.status) || (r.case.status === "accepted" && !r.case.awaitingPayment) || (r.case.followupQuestion && !r.case.followupAnswer);
        if (waiting) timer = setTimeout(tick, 5000);
      } catch (e) {
        if (alive) setError(e instanceof Error ? e.message : "Errore");
      }
    };
    tick();
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
    };
  }, [caseId]);

  async function act(body: unknown) {
    setError(null);
    try {
      await api(`/api/v1/area/casi/${caseId}`, { method: "POST", body });
      await load();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Errore");
      return false;
    }
  }

  if (error && !data) return <p role="alert" className="text-danger">{error}</p>;
  if (!data) return <div className="h-64 animate-pulse rounded-2xl bg-mist" aria-busy="true" />;
  const c = data.case;
  const step = tappa(c);
  const total = c.totalCents ?? (c.feeCents ?? 0) + (c.serviceFeeCents ?? 0);
  return (
    <div className="space-y-8" data-testid="caso-dettaglio">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/area-personale/secondo-parere" className="back-link">
          <ArrowLeft aria-hidden /> Tutte le richieste
        </Link>
        <CaseChip status={c.status} awaitingPayment={c.awaitingPayment} />
      </div>
      <div>
        <h1 className="area-title">Secondo parere · {c.specialty}</h1>
        <p className="area-lead">
          Inviata il {formatDateTime(c.createdAt)}
          {data.physician ? ` · ${data.physician.displayName}` : ""}
        </p>
      </div>
      {c.isSimulated ? <SimulationNotice /> : null}

      {c.status !== "declined" && c.status !== "closed" ? (
        <ol className="grid grid-cols-5 gap-1.5" aria-label="A che punto è la richiesta" data-testid="caso-tappe">
          {TAPPE.map((t, i) => (
            <li key={t} aria-current={i + 1 === step ? "step" : undefined} className="min-w-0">
              <span className={`block h-2 rounded-full ${i + 1 <= step ? "bg-teal" : "bg-mist"}`} />
              <span className={`mt-2 block truncate text-sm font-semibold ${i + 1 === step ? "text-ink" : "text-muted"}`}>{t}</span>
            </li>
          ))}
        </ol>
      ) : null}

      {error ? (
        <p role="alert" className="field-error">
          {error}
        </p>
      ) : null}

      {/* L'azione del momento, sempre in alto. */}
      {c.status === "triage" ? (
        <p className="callout" role="status">
          <span className="callout-text">
            {data.triage ? `${data.triage.displayName}, medico del nostro gruppo,` : "Un medico del nostro gruppo"} sta leggendo la richiesta per affidarla allo specialista giusto. Non paghi nulla finché lo specialista non accetta.
          </span>
        </p>
      ) : null}
      {c.status === "submitted" ? (
        <p className="callout" role="status">
          <span className="callout-text">
            {data.physician?.displayName ?? "Lo specialista"} sta leggendo la richiesta. Ti dirà entro quando risponde, oppure se gli serve un documento in più. Questa pagina si aggiorna da sola.
          </span>
        </p>
      ) : null}
      {c.status === "info-requested" ? <RispostaInfo request={c.infoRequest ?? ""} simulated={c.isSimulated} onSend={(reply, exampleKeys) => act({ kind: "reply-info", reply, exampleKeys, documentIds: [] })} /> : null}
      {c.status === "accepted" && c.awaitingPayment ? (
        <section className="card border-teal/40 p-6 sm:p-7" aria-labelledby="accettata-titolo" data-testid="caso-accettata">
          <h2 id="accettata-titolo" className="area-h2 flex items-center gap-2.5">
            <CalendarClock aria-hidden className="h-6 w-6 shrink-0 text-teal" /> {data.physician?.displayName ?? "Lo specialista"} ha accettato
          </h2>
          <p className="mt-3 text-[1.0625rem] text-ink-soft">
            Ti risponde entro <b>{c.responseDays ?? 5} giorni lavorativi</b> dal pagamento. Se il parere non arriva entro quella data, ti rimborsiamo tutto.
          </p>
          <dl className="mt-4 grid gap-2 text-[1.0625rem]">
            <div className="flex justify-between gap-4 border-b border-line pb-2">
              <dt>Onorario dello specialista</dt>
              <dd className="tabular font-semibold">{euro(c.feeCents ?? 0)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line pb-2">
              <dt>Quota di servizio</dt>
              <dd className="tabular font-semibold">{euro(c.serviceFeeCents ?? 0)}</dd>
            </div>
            <div className="flex justify-between gap-4 text-lg">
              <dt className="font-bold">Totale</dt>
              <dd className="tabular font-bold">{euro(total)}</dd>
            </div>
          </dl>
          <div className="mt-5">
            <PaymentPending payPath={`/api/v1/area/casi/${caseId}/pagamento`} title="Ultimo passo: il pagamento" text="Dopo il pagamento lo specialista inizia a scrivere. Puoi ancora ritirare la richiesta senza alcun addebito." label={`Paga ${euro(total)}`} />
          </div>
        </section>
      ) : null}
      {c.status === "accepted" && !c.awaitingPayment ? (
        <p className="callout" role="status">
          <span className="callout-text">
            Pagamento registrato. {data.physician?.displayName ?? "Lo specialista"} sta scrivendo il parere{c.dueAt ? `: arriva entro ${fmtDay(c.dueAt)}` : ""}. Ti avvisiamo per email, senza dati sanitari nel messaggio.
          </span>
        </p>
      ) : null}
      {c.status === "declined" ? (
        <section className="card border-warn/40 p-6 sm:p-7" aria-labelledby="rifiuto-titolo">
          <h2 id="rifiuto-titolo" className="area-h2">
            {c.expiredAt ? (data.order?.status === "paid" || data.order?.status === "refunded" ? "Il parere non è arrivato in tempo" : "La richiesta non è stata letta in tempo") : "Lo specialista non ha accettato la richiesta"}
          </h2>
          {c.declineReason ? <p className="mt-3 text-[1.0625rem] text-ink-soft">{c.declineReason}</p> : null}
          <p className="mt-3 text-[1.0625rem] font-semibold text-ink">{data.order?.status === "paid" || data.order?.status === "refunded" ? "Ti restituiamo tutto quello che hai pagato." : "Non hai pagato nulla."} Puoi preparare una nuova richiesta, anche lasciando scegliere a noi lo specialista.</p>
          <Link href="/area-personale/secondo-parere/nuovo" className="btn btn-secondary mt-4">
            Nuova richiesta
          </Link>
        </section>
      ) : null}

      {(c.status === "answered" || c.status === "closed") && c.opinion ? (
        <section aria-labelledby="parere-titolo" data-testid="caso-parere">
          <h2 id="parere-titolo" className="area-h2 mb-4">
            Il parere
          </h2>
          <div className="tm">
            <LetteraParere parere={c.opinion} titolo={c.question} specialita={c.specialty} esempio={c.isSimulated} firma={{ nome: data.physician?.displayName ?? "Lo specialista", data: c.answeredAt ? `Firmato il ${formatDateTime(c.answeredAt)}` : "", impronta: c.answerHash ?? undefined }} />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
              <FileText aria-hidden className="h-5 w-5" /> Stampa o salva in PDF
            </button>
          </div>
        </section>
      ) : (c.status === "answered" || c.status === "closed") && c.answer ? (
        <section className="card p-6 sm:p-7" aria-labelledby="parere-titolo">
          <h2 id="parere-titolo" className="area-h2">
            Il parere
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-lg text-ink">{c.answer}</p>
        </section>
      ) : null}

      {c.followupQuestion ? (
        <section className="card p-6 sm:p-7" aria-labelledby="chiarimento-titolo" data-testid="caso-chiarimento">
          <h2 id="chiarimento-titolo" className="area-h2">
            La tua domanda di chiarimento
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-[1.0625rem] text-ink-soft">{c.followupQuestion}</p>
          {c.followupAnswer ? (
            <>
              <h3 className="area-h3 mt-5">La risposta</h3>
              <p className="mt-2 whitespace-pre-wrap text-[1.0625rem] text-ink">{c.followupAnswer}</p>
            </>
          ) : (
            <p className="meta mt-3">In attesa della risposta dello specialista.</p>
          )}
        </section>
      ) : c.followupOpen ? (
        <Chiarimento onSend={(question) => act({ kind: "followup", question })} />
      ) : null}

      {c.status === "answered" || c.status === "closed" ? (
        <section className="card p-6 sm:p-7" aria-labelledby="dopo-titolo" data-testid="caso-dopo">
          <h2 id="dopo-titolo" className="area-h2">
            Com’è andata?
          </h2>
          <div className="mt-3 flex gap-1" role="group" aria-label="Il tuo voto, da 1 a 5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" aria-pressed={(c.rating ?? 0) >= n} aria-label={`${n} su 5`} className="grid h-11 w-11 place-items-center rounded-full" onClick={() => act({ kind: "rate", rating: n })}>
                <Star aria-hidden className={`h-7 w-7 ${(c.rating ?? 0) >= n ? "fill-current text-warn" : "text-muted"}`} />
              </button>
            ))}
          </div>
          <label className="field-check mt-5">
            <input type="checkbox" checked={c.publishConsent} onChange={(e) => act({ kind: "publish-consent", value: e.target.checked })} />
            <span>
              Facoltativo: potete pubblicare il mio caso tra le <Link href="/secondo-parere/domande-e-risposte" className="link">domande e risposte</Link>, riscritto senza nessun dato che mi renda riconoscibile e riletto dallo specialista. Posso togliere il permesso quando voglio.
            </span>
          </label>
        </section>
      ) : null}

      <details className="card p-6 sm:p-7" open={["triage", "submitted", "info-requested"].includes(c.status)}>
        <summary className="area-h2 flex min-h-11 cursor-pointer items-center gap-2.5">
          <MessageSquareText aria-hidden className="h-6 w-6 shrink-0 text-teal" /> Il tuo racconto e i documenti
        </summary>
        {c.story ? (
          <dl className="mt-4 grid gap-4 text-[1.0625rem]">
            <div>
              <dt className="font-bold">Che cosa ti hanno detto</dt>
              <dd className="mt-1 whitespace-pre-wrap text-ink-soft">{c.story.detto}</dd>
            </div>
            {c.story.proposto ? (
              <div>
                <dt className="font-bold">Che cosa ti hanno proposto</dt>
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
              <dt className="font-bold">Le tue domande</dt>
              <dd className="mt-1">
                <ol className="list-decimal space-y-1 pl-6 text-ink-soft">
                  {c.story.domande.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ol>
              </dd>
            </div>
          </dl>
        ) : (
          <p className="mt-3 whitespace-pre-wrap text-[1.0625rem] text-ink-soft">{c.question}</p>
        )}
        <h3 className="area-h3 mt-6">Documenti ({data.attachments.length})</h3>
        <ul className="mt-2 grid gap-2">
          {data.attachments.map((a) => (
            <li key={a.id} className="flex items-start gap-2 text-[1.0625rem]">
              <Paperclip aria-hidden className="mt-1 h-4 w-4 shrink-0 text-teal" />
              <span>
                {a.documentId ? (
                  <Link href={`/area-personale/documenti/${a.documentId}`} className="link">
                    {a.title}
                  </Link>
                ) : (
                  a.title
                )}
                {a.synthetic ? <span className="meta"> · esempio</span> : null}
                {a.addedAfterRequest ? <span className="meta"> · aggiunto dopo</span> : null}
              </span>
            </li>
          ))}
        </ul>
        <ChiHaAperto accessi={data.accessi ?? []} />
      </details>

      <section aria-labelledby="storico-titolo" className="side-card">
        <h2 id="storico-titolo" className="side-card-title">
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

      <div className="flex flex-wrap gap-3">
        {["triage", "submitted", "info-requested"].includes(c.status) || (c.status === "accepted" && c.awaitingPayment) ? (
          <button type="button" className="btn btn-secondary" onClick={() => act({ kind: "withdraw" })} data-testid="caso-ritira">
            Ritira la richiesta (nessun addebito)
          </button>
        ) : null}
        {["answered", "declined"].includes(c.status) && !(c.followupQuestion && !c.followupAnswer) ? (
          <button type="button" className="btn btn-secondary" onClick={() => act({ kind: "close" })}>
            Chiudi la richiesta
          </button>
        ) : null}
      </div>
    </div>
  );
}

function RispostaInfo({ request, simulated, onSend }: { request: string; simulated: boolean; onSend: (reply: string, exampleKeys: string[]) => Promise<boolean> }) {
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <section className="card border-warn/40 p-6 sm:p-7" aria-labelledby="info-titolo" data-testid="caso-info">
      <h2 id="info-titolo" className="area-h2 flex items-center gap-2.5">
        <Stethoscope aria-hidden className="h-6 w-6 shrink-0 text-warn" /> Lo specialista ti chiede qualcosa
      </h2>
      <p className="mt-3 whitespace-pre-wrap text-[1.0625rem] text-ink">{request}</p>
      <form
        className="mt-4 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          await onSend(reply, []);
          setBusy(false);
        }}
      >
        <div>
          <label htmlFor="info-risposta" className="field-label">
            La tua risposta
          </label>
          <textarea id="info-risposta" className="field-input" rows={4} minLength={5} maxLength={1500} required value={reply} onChange={(e) => setReply(e.target.value)} />
          <p className="field-hint">{simulated ? "È una prova: scrivi pure una risposta inventata." : "Se ti chiede un documento, caricalo prima nel tuo archivio."}</p>
        </div>
        <button type="submit" className="btn btn-primary" disabled={busy || reply.trim().length < 5}>
          {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null} Invia la risposta
        </button>
      </form>
    </section>
  );
}

function Chiarimento({ onSend }: { onSend: (q: string) => Promise<boolean> }) {
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <section className="card p-6 sm:p-7" aria-labelledby="chiarimento-titolo" data-testid="caso-chiarimento-nuovo">
      <h2 id="chiarimento-titolo" className="area-h2">
        Ti resta un dubbio?
      </h2>
      <p className="mt-2 text-[1.0625rem] text-ink-soft">{`Una domanda di chiarimento allo stesso specialista, compresa nel prezzo, entro ${CHIARIMENTO_GIORNI} giorni dal parere.`}</p>
      <form
        className="mt-4 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          if (await onSend(q)) setQ("");
          setBusy(false);
        }}
      >
        <label htmlFor="chiarimento" className="sr-only">
          La tua domanda di chiarimento
        </label>
        <textarea id="chiarimento" className="field-input" rows={3} minLength={10} maxLength={600} required value={q} onChange={(e) => setQ(e.target.value)} />
        <button type="submit" className="btn btn-primary" disabled={busy || q.trim().length < 10}>
          {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null} Invia la domanda
        </button>
      </form>
    </section>
  );
}

/** Il dettaglio di un passo ripete spesso il nome del passo («Pagamento registrato: …»): si mostra senza il doppione. */
export function eventDetail(label: string, detail: string | null): string {
  if (!detail) return "";
  const rest = detail.startsWith(`${label}: `) ? detail.slice(label.length + 2) : detail;
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}

/** Facsimile del referto per il medico (lettura sola). */
export function CaseDocument({ document }: { document: { title: string; extracted: ExtractedDocument | null } | null }) {
  if (!document?.extracted) return <p className="text-muted">Referto non disponibile.</p>;
  return <Facsimile doc={document.extracted} highlightLine={null} compact />;
}

/**
 * 6/12/2026 (sicurezza dei dati): chi ha aperto i tuoi documenti, con nome e ruolo. Lo registra il server ogni volta che
 * un medico apre il caso (una riga all'ora per medico): il paziente lo vede, nessuno lo può modificare.
 */
const RUOLO_ACCESSO: Record<AccessoDocumenti["accessorRole"], string> = { specialist: "specialista", triage: "medico che smista", admin: "assistenza" };

function ChiHaAperto({ accessi }: { accessi: AccessoDocumenti[] }) {
  return (
    <div className="mt-6" data-testid="caso-accessi">
      <h3 className="area-h3 flex items-center gap-2">
        <Lock aria-hidden className="h-5 w-5 shrink-0 text-teal" /> Chi ha aperto i tuoi documenti
      </h3>
      {accessi.length ? (
        <ul className="mt-2 grid gap-1.5 text-[1.0625rem]">
          {accessi.map((a) => (
            <li key={a.id} className="text-ink-soft">
              <b className="text-ink">{a.accessorLabel}</b> ({RUOLO_ACCESSO[a.accessorRole]}) · {formatDateTime(a.createdAt)}
            </li>
          ))}
        </ul>
      ) : (
        <p className="meta mt-2">Ancora nessuno. Li apre solo il medico a cui è affidata la richiesta, e qui vedi quando.</p>
      )}
    </div>
  );
}
