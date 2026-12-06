"use client";

import { FUNNEL_LABELS, SOURCE_LABELS, toSource } from "@/domain/metrics/funnel";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { Download } from "lucide-react";
import { api, formatDateTime, ORDER_STATUS_LABEL } from "@/components/area/api";
import { CaseChip } from "@/components/area/cases";

const NAV = [
  ["/admin", "Panoramica"],
  ["/admin/lista-attesa", "Lista d'attesa"],
  ["/admin/medici", "Specialisti"],
  ["/admin/casi", "Casi"],
  ["/admin/onorari", "Onorari"],
  ["/admin/domande", "Domande e risposte"],
  ["/admin/ordini", "Ordini"],
  ["/admin/recensioni", "Recensioni"],
  ["/admin/segnalazioni", "Segnalazioni"],
  ["/admin/registro", "Registro"],
  ["/admin/configurazione", "Configurazione"],
] as const;

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Amministrazione" className="mb-8 sm:mb-10">
      <ul className="tab-pills">
        {NAV.map(([href, label]) => {
          const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? "page" : undefined} className="tab-pill tab-pill-sm">
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function useLoad<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(() => api<T>(path).then(setData).catch((e) => setError(e.message)), [path]);
  useEffect(() => {
    reload();
  }, [reload]);
  return { data, error, reload };
}

function Frame({ title, lead, error, children }: { title: string; lead?: string; error: string | null; children: React.ReactNode }) {
  return (
    <div>
      <AdminNav />
      <h1 className="area-title">{title}</h1>
      {lead ? <p className="area-lead">{lead}</p> : null}
      {error ? (
        <p role="alert" className="field-error mt-5">
          {error}
        </p>
      ) : null}
      <div className="mt-7">{children}</div>
    </div>
  );
}

/** Celle fatte solo di cifre (conteggi, percentuali, importi): cifre allineate in colonna. */
const NUMERIC = /^[\d.,\s/%€$]+$/;

function Table({ head, rows, label }: { head: string[]; rows: React.ReactNode[][]; label: string }) {
  if (rows.length === 0) return <p className="empty-note">Nessun elemento, per ora.</p>;
  return (
    <div className="data-table-wrap" tabIndex={0} role="region" aria-label={label}>
      <table className="data-table">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className={typeof c === "string" && NUMERIC.test(c) ? "tabular" : undefined}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const euro = (c: number) => (c / 100).toLocaleString("it-IT", { style: "currency", currency: "EUR" });

type VetrinaRow = { visits: number; ctas: number; examples: number; signups: number };
type VetrinaData = {
  days: number;
  weeks: (VetrinaRow & { week: string })[];
  bySource: (VetrinaRow & { source: string })[];
  byService: { service: string; visits: number; ctas: number; signups: number }[];
  byCap?: { cap: string; signups: number; covered: boolean }[];
  afterTrial?: { examples: number; usefulYes: number; usefulNo: number; signupsAfterTrial: number };
};

const SERVICE_NAMES: Record<string, string> = { capisci: "Capisci il tuo referto", domicilio: "Visita a domicilio", "parla-con-un-medico": "Videoconsulto", "secondo-parere": "Secondo parere" };

/** Percentuale leggibile: «—» quando il denominatore è zero, mai una divisione per zero. */
function pct(n: number, d: number): string {
  if (!d) return "—";
  return `${((n / d) * 100).toLocaleString("it-IT", { maximumFractionDigits: 1 })}%`;
}

const weekLabel = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `dal ${d}/${m}/${y}`;
};

/** Ciclo 2, fase 2: la vetrina in tre tabelle. Le soglie di decisione sono ipotesi scritte in PRODUCT_ROADMAP.md. */
function VetrinaSection({ v }: { v: VetrinaData }) {
  return (
    <section aria-labelledby="vetrina-titolo" className="mt-12" data-testid="admin-vetrina">
      <h2 id="vetrina-titolo" className="area-h2">Vetrina: chi arriva e chi chiede di essere avvisato</h2>
      <p className="meta mt-2 max-w-[60rem]">
        Contatori anonimi (nessun cookie, nessun IP) e iscrizioni alla lista d&apos;attesa dei servizi. «Iscrizioni su visite» è il numero da guardare ogni settimana; le soglie
        per decidere sono in PRODUCT_ROADMAP.md. Dal 12/11/2026 una visita conta una volta per scheda: ricariche, robot, anteprime dei link e browser
        automatici sono esclusi.
      </p>
      <h3 className="area-h3 mb-3 mt-8">Per settimana</h3>
      <Table
        label="Vetrina per settimana"
        head={["Settimana", "Visite", "Clic sui servizi", "Esempio completato", "Iscrizioni", "Iscrizioni su visite"]}
        rows={v.weeks.map((w) => [weekLabel(w.week), String(w.visits), String(w.ctas), String(w.examples), String(w.signups), pct(w.signups, w.visits)])}
      />
      <h3 className="area-h3 mb-3 mt-8">Per sorgente, ultimi {v.days} giorni</h3>
      <Table
        label="Vetrina per sorgente"
        head={["Da dove arrivano", "Visite", "Clic sui servizi", "Esempio completato", "Iscrizioni", "Iscrizioni su visite"]}
        rows={v.bySource.map((r) => [SOURCE_LABELS[toSource(r.source)], String(r.visits), String(r.ctas), String(r.examples), String(r.signups), pct(r.signups, r.visits)])}
      />
      <h3 className="area-h3 mb-3 mt-8">Per servizio, ultimi {v.days} giorni</h3>
      <Table
        label="Vetrina per servizio"
        head={["Servizio", "Visite alla pagina", "Clic sull'azione", "Iscrizioni", "Iscrizioni su visite"]}
        rows={v.byService.map((r) => [SERVICE_NAMES[r.service] ?? r.service, String(r.visits), String(r.ctas), String(r.signups), pct(r.signups, r.visits)])}
      />
      {v.byCap ? (
        <>
          <h3 className="area-h3 mb-3 mt-8">Visita a domicilio: richieste per CAP, ultimi {v.days} giorni</h3>
          {v.byCap.length ? (
            <Table label="Visita a domicilio per CAP" head={["CAP", "Iscrizioni", "Zona"]} rows={v.byCap.map((r) => [r.cap, String(r.signups), r.covered ? "già coperta (area pilota)" : "non coperta"])} />
          ) : (
            <p className="empty-note" data-testid="admin-cap-vuoto">
              Nessuna iscrizione con CAP per ora. Compaiono qui quando qualcuno chiede di essere avvisato per la sua zona.
            </p>
          )}
        </>
      ) : null}
      {v.afterTrial ? (
        <>
          <h3 className="area-h3 mb-3 mt-8">Dopo la prova, ultimi {v.days} giorni</h3>
          <Table
            label="Vetrina dopo la prova"
            head={["Esempio completato", "«Utile»: sì", "«Utile»: non molto", "Iscrizioni subito dopo una prova", "Iscrizioni su esempi completati"]}
            rows={[[String(v.afterTrial.examples), String(v.afterTrial.usefulYes), String(v.afterTrial.usefulNo), String(v.afterTrial.signupsAfterTrial), pct(v.afterTrial.signupsAfterTrial, v.afterTrial.examples)]]}
          />
        </>
      ) : null}
    </section>
  );
}

export function AdminOverview() {
  const { data, error } = useLoad<{ overview: Record<string, number>; funnel?: { days: number; steps: Record<string, number> }; vetrina?: VetrinaData; aiCosts?: { days: number; runs: number; documents: number; inputTokens: number; outputTokens: number; usd: number; usdPerDocument: number } }>("/api/v1/admin/panoramica");
  const o = data?.overview;
  // Voce, numero e, quando serve, una riga di dettaglio sotto: il numero resta intero anche su telefono.
  const items: [string, string, string?][] = o
    ? [
        ["Utenti", String(o.users), `di cui ${o.demoUsers} demo`],
        ["Documenti", String(o.documents)],
        ["Report pronti", String(o.reportsReady)],
        ["Dossier", String(o.dossiers)],
        ["Ordini pagati", String(o.ordersPaid), euro(o.revenueCents)],
        ["Ordini in attesa", String(o.ordersPending)],
        ["Lista d'attesa", String(o.waitlist)],
        ["Casi aperti", String(o.casesOpen)],
        ["Medici verificati", String(o.physiciansVerified)],
        ["Job falliti", String(o.jobsFailed)],
      ]
    : [];
  return (
    <Frame title="Panoramica" lead="Numeri dell'istanza. In demo sono dati inventati e account dimostrativi." error={error}>
      <dl className="stat-grid">
        {items.map(([k, v, sub]) => (
          <div key={k} className="stat-card">
            <dt>{k}</dt>
            <dd className="tabular">
              {v}
              {sub ? <span className="stat-sub">{sub}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
      <p className="empty-note mt-5">
        Apertura dei servizi, candidature dei medici, fasce e assegnazioni di domicilio, videoconsulto e secondo parere si gestiscono nelle{" "}
        <Link href="/prova/amministrazione" className="link font-bold">
          prestazioni con un medico (prova)
        </Link>
        .
      </p>
      {data?.funnel ? (
        <section aria-labelledby="funnel-titolo" className="mt-12">
          <h2 id="funnel-titolo" className="area-h2">Percorso delle persone, ultimi {data.funnel.days} giorni</h2>
          <p className="meta mb-4 mt-2 max-w-[60rem]">Visite e clic sono contatori anonimi per giorno; gli altri passi vengono dai dati del sito. Account demo esclusi.</p>
          <Table label="Funnel" head={["Passo", "Numero"]} rows={Object.entries(data.funnel.steps).map(([k, v]) => [FUNNEL_LABELS[k] ?? k, String(v)])} />
        </section>
      ) : null}
      {data?.vetrina ? <VetrinaSection v={data.vetrina} /> : null}
      {data?.aiCosts ? (
        <section aria-labelledby="costi-ai-titolo" className="mt-12" data-testid="admin-costi-ai">
          <h2 id="costi-ai-titolo" className="area-h2">Costo AI, ultimi {data.aiCosts.days} giorni</h2>
          <p className="meta mb-4 mt-2 max-w-[60rem]">Calcolato dai token registrati per ogni passo e dalle tariffe pubblicate. Account demo esclusi.</p>
          <Table
            label="Costo AI"
            head={["Voce", "Valore"]}
            rows={[
              ["Documenti elaborati", String(data.aiCosts.documents)],
              ["Chiamate al modello", String(data.aiCosts.runs)],
              ["Token in ingresso / in uscita", `${data.aiCosts.inputTokens} / ${data.aiCosts.outputTokens}`],
              ["Costo totale", `$${data.aiCosts.usd.toFixed(2)}`],
              ["Costo medio per documento", `$${data.aiCosts.usdPerDocument.toFixed(3)}`],
            ]}
          />
        </section>
      ) : null}
    </Frame>
  );
}

export function AdminWaitlist() {
  const { data, error } = useLoad<{ waitlist: { id: string; email: string; interest: string; organization: string | null; note: string | null; created_at: string }[] }>("/api/v1/admin/lista-attesa");
  return (
    <Frame title="Lista d'attesa" lead="Manifestazioni di interesse non vincolanti. Nessuna email viene inviata automaticamente." error={error}>
      <a href="/api/v1/admin/lista-attesa?formato=csv" className="btn btn-secondary btn-sm mb-5">
        <Download aria-hidden className="h-4 w-4" /> Scarica l&apos;elenco (CSV)
      </a>
      <Table label="Lista d'attesa" head={["Email", "Interesse", "Organizzazione", "Nota", "Data"]} rows={(data?.waitlist ?? []).map((w) => [w.email, w.interest, w.organization ?? "—", w.note ?? "—", formatDateTime(w.created_at)])} />
    </Frame>
  );
}

type AdminPhysician = { id: string; displayName: string; specialty: string; kind: "specialist" | "triage"; email: string; registrationRef: string | null; status: string; openCases: number; isExample: boolean; feeCents: number; responseDays: number; paused: boolean; slug: string; checks: Partial<Record<string, string>>; contract?: { version: string; acceptedAt: string } | null; createdAt: string };

/** Ricerca pubblica dei medici iscritti all'Albo (portale FNOMCeO): si controlla nome, Ordine e iscrizione a mano. */
const ALBO_URL = "https://portale.fnomceo.it/cerca-prof/index.php";

/**
 * 6/12/2026: uno specialista vero compare sul sito solo dopo tre verifiche spuntate qui (Albo FNOMCeO, assicurazione,
 * contratto firmato). Ogni spunta è registrata con data e autore.
 */
export function AdminPhysicians() {
  const { data, error, reload } = useLoad<{ physicians: AdminPhysician[]; checks: { key: string; label: string }[] }>("/api/v1/admin/medici");
  const [msg, setMsg] = useState<string | null>(null);
  const set = async (id: string, status: string) => {
    setMsg(null);
    try {
      await api(`/api/v1/admin/medici/${id}`, { method: "POST", body: { status } });
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Errore");
    }
    reload();
  };
  const check = async (id: string, key: string, done: boolean) => {
    await api(`/api/v1/admin/medici/${id}/verifiche`, { method: "POST", body: { key, done } });
    reload();
  };
  const STATUS: Record<string, string> = { pending: "Da verificare", verified: "Verificato", suspended: "Sospeso" };
  const list = data?.physicians ?? [];
  const groups: [string, AdminPhysician[]][] = [
    ["Candidature da verificare", list.filter((p) => p.status === "pending")],
    ["Attivi", list.filter((p) => p.status === "verified")],
    ["Sospesi", list.filter((p) => p.status === "suspended")],
  ];
  return (
    <Frame title="Specialisti" lead="Uno specialista compare sul sito solo con le tre verifiche spuntate: iscrizione all'Albo (FNOMCeO), assicurazione professionale, contratto firmato. Ogni spunta resta nel registro." error={error ?? msg}>
      <div className="space-y-10">
        {groups.map(([title, rows]) => (
          <section key={title} aria-label={title}>
            <h2 className="area-h2">
              {title} <span className="meta">({rows.length})</span>
            </h2>
            {rows.length === 0 ? (
              <p className="empty-note mt-3">Nessuno.</p>
            ) : (
              <ul className="mt-4 grid gap-4 lg:grid-cols-2">
                {rows.map((p) => (
                  <li key={p.id} className="card p-5" data-testid="admin-medico">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-lg font-bold">
                          {p.displayName}
                          {p.isExample ? <span className="meta font-normal"> · esempio</span> : null}
                        </p>
                        <p className="meta">
                          {p.kind === "triage" ? "Smistamento" : p.specialty} · {p.email}
                        </p>
                        <p className="meta">
                          {p.registrationRef ?? "Iscrizione non indicata"} · onorario {euro(p.feeCents)} · {p.responseDays} gg · casi aperti {p.openCases}
                          {p.paused ? " · in pausa" : ""}
                        </p>
                      </div>
                      <span className={clsx("chip", p.status === "verified" ? "bg-marker-soft text-teal-deep" : p.status === "suspended" ? "bg-mist text-muted" : "bg-cream text-warn")}>{STATUS[p.status] ?? p.status}</span>
                    </div>
                    {!p.isExample ? (
                      <p className="meta mt-3">
                        <a href={ALBO_URL} target="_blank" rel="noopener noreferrer" className="link">
                          Cerca sull’Albo FNOMCeO
                        </a>{" "}
                        · condizioni {p.contract ? `accettate il ${formatDateTime(p.contract.acceptedAt)} (${p.contract.version})` : "non ancora accettate"}
                      </p>
                    ) : null}
                    <fieldset className="mt-4">
                      <legend className="field-label">Verifiche</legend>
                      {(data?.checks ?? []).map((c) => (
                        <label key={c.key} className="field-check">
                          <input type="checkbox" checked={Boolean(p.checks[c.key])} onChange={(e) => check(p.id, c.key, e.target.checked)} />
                          <span>
                            {c.label}
                            {p.checks[c.key] ? <span className="meta"> · {formatDateTime(p.checks[c.key] as string)}</span> : null}
                          </span>
                        </label>
                      ))}
                    </fieldset>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {p.status !== "verified" ? (
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => set(p.id, "verified")}>
                          Pubblica il profilo
                        </button>
                      ) : p.slug ? (
                        <Link href={`/secondo-parere/specialisti/${p.slug}`} className="btn btn-secondary btn-sm">
                          Profilo pubblico
                        </Link>
                      ) : null}
                      {p.status !== "suspended" ? (
                        <button type="button" className="danger-link" onClick={() => set(p.id, "suspended")}>
                          Sospendi
                        </button>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </Frame>
  );
}

export function AdminCases() {
  const { data, error, reload } = useLoad<{ cases: { id: string; specialty: string; status: string; awaitingPayment: boolean; patientEmail: string; physicianName: string | null; triageName: string | null; createdAt: string; dueAt: string | null; isSimulated: boolean; totalCents: number | null }[] }>("/api/v1/admin/casi");
  const phys = useLoad<{ physicians: AdminPhysician[] }>("/api/v1/admin/medici");
  const assign = async (caseId: string, physicianId: string) => {
    if (!physicianId) return;
    await api(`/api/v1/admin/casi/${caseId}`, { method: "POST", body: { physicianId } });
    reload();
  };
  const verified = (phys.data?.physicians ?? []).filter((p) => p.status === "verified" && p.kind === "specialist" && !p.paused);
  const [now] = useState(() => Date.now());
  const late = (c: { status: string; awaitingPayment: boolean; dueAt: string | null }) => c.status === "accepted" && !c.awaitingPayment && c.dueAt && new Date(c.dueAt).getTime() < now;
  const [esito, setEsito] = useState<string | null>(null);
  const scadenze = async () => {
    const r = await api<{ esito: { promemoria: number; scaduti: number; nonLetti: number; nonPagati: number } }>("/api/v1/admin/casi", { method: "POST" });
    const e = r.esito;
    setEsito(`Promemoria inviati: ${e.promemoria} · rimborsati per tempo scaduto: ${e.scaduti} · non letti chiusi: ${e.nonLetti} · non pagati chiusi: ${e.nonPagati}`);
    reload();
  };
  return (
    <Frame title="Casi di secondo parere" lead="Il racconto, i documenti e il parere non sono mostrati qui: restano fra la persona e i medici del caso. In rosso i pareri oltre la data promessa: ogni notte si chiudono da soli con il rimborso." error={error}>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-secondary btn-sm" onClick={scadenze} data-testid="admin-scadenze">
          Controlla le scadenze adesso
        </button>
        {esito ? (
          <p className="meta" role="status">
            {esito}
          </p>
        ) : null}
      </div>
      <Table
        label="Casi"
        head={["Data", "Specialità", "Persona", "Specialista", "Stato", "Entro", "Totale", "Affida"]}
        rows={(data?.cases ?? []).map((c) => [
          formatDateTime(c.createdAt),
          `${c.specialty}${c.isSimulated ? " (simulazione)" : ""}`,
          c.patientEmail,
          c.physicianName ?? (c.triageName ? `Smista: ${c.triageName}` : "—"),
          <CaseChip key="s" status={c.status} awaitingPayment={c.awaitingPayment} />,
          c.dueAt ? <span key="d" className={late(c) ? "font-bold text-danger" : undefined}>{formatDateTime(c.dueAt)}</span> : "—",
          c.totalCents ? euro(c.totalCents) : "—",
          c.status === "triage" || c.status === "submitted" ? (
            <label key="a" className="block">
              <span className="sr-only">Affida il caso a uno specialista</span>
              <select defaultValue="" onChange={(e) => assign(c.id, e.target.value)} className="field-input mt-0 min-h-11 min-w-[11rem] text-base">
                <option value="">Scegli…</option>
                {verified.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.displayName} · {p.specialty}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            "—"
          ),
        ])}
      />
    </Frame>
  );
}

type Payout = { id: string; caseId: string; physicianName?: string; feeCents: number; serviceFeeCents: number; status: "maturato" | "pagato" | "annullato"; payableFrom: string; paidAt: string | null; transferRef: string | null; isSimulated: boolean; createdAt: string };

/**
 * Onorari (6/12/2026): per ogni parere firmato l'onorario dello specialista e la quota del servizio, separati.
 * Pagabile dopo i sette giorni del chiarimento: con Stripe Connect (se attivo) o con bonifico, segnato qui.
 * Il CSV è per il commercialista.
 */
export function AdminPayouts() {
  const { data, error, reload } = useLoad<{ payouts: Payout[]; connect: boolean }>("/api/v1/admin/onorari");
  const [msg, setMsg] = useState<string | null>(null);
  const [now] = useState(() => Date.now());
  const rows = data?.payouts ?? [];
  const sum = (f: (p: Payout) => boolean, k: "feeCents" | "serviceFeeCents") => rows.filter(f).reduce((t, p) => t + p[k], 0);
  const pay = async (id: string, modo: "bonifico" | "stripe") => {
    setMsg(null);
    try {
      await api(`/api/v1/admin/onorari/${id}`, { method: "POST", body: { modo } });
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Errore");
    }
    reload();
  };
  const STATO: Record<Payout["status"], string> = { maturato: "Da pagare", pagato: "Pagato", annullato: "Annullato" };
  return (
    <Frame title="Onorari degli specialisti" lead="Onorario dello specialista e quota di servizio restano due voci separate. Un onorario si paga dopo i sette giorni del chiarimento." error={error ?? msg}>
      <dl className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="card p-4">
          <dt className="meta">Onorari da pagare</dt>
          <dd className="tabular text-2xl font-bold">{euro(sum((p) => p.status === "maturato", "feeCents"))}</dd>
        </div>
        <div className="card p-4">
          <dt className="meta">Onorari pagati</dt>
          <dd className="tabular text-2xl font-bold">{euro(sum((p) => p.status === "pagato", "feeCents"))}</dd>
        </div>
        <div className="card p-4">
          <dt className="meta">Quote di servizio</dt>
          <dd className="tabular text-2xl font-bold">{euro(sum((p) => p.status !== "annullato", "serviceFeeCents"))}</dd>
        </div>
      </dl>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- è un file CSV, non una pagina */}
      <a href="/api/v1/admin/onorari?formato=csv" className="btn btn-secondary btn-sm mb-5">
        <Download aria-hidden className="h-4 w-4" /> Scarica per il commercialista (CSV)
      </a>
      <Table
        label="Onorari"
        head={["Parere", "Specialista", "Onorario", "Quota", "Stato", "Pagabile dal", "Azione"]}
        rows={rows.map((p) => [
          `${formatDateTime(p.createdAt)}${p.isSimulated ? " (simulazione)" : ""}`,
          p.physicianName ?? "—",
          euro(p.feeCents),
          euro(p.serviceFeeCents),
          p.status === "pagato" ? `Pagato${p.transferRef ? ` · ${p.transferRef}` : ""}` : STATO[p.status],
          formatDateTime(p.payableFrom),
          p.status === "maturato" ? (
            new Date(p.payableFrom).getTime() > now ? (
              <span key="a" className="meta">
                Dopo il chiarimento
              </span>
            ) : (
              <span key="a" className="flex flex-wrap gap-2">
                {data?.connect ? (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => pay(p.id, "stripe")}>
                    Paga con Stripe
                  </button>
                ) : null}
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => pay(p.id, "bonifico")}>
                  Segna pagato
                </button>
              </span>
            )
          ) : (
            "—"
          ),
        ])}
      />
    </Frame>
  );
}

/**
 * Domande e risposte (6/12/2026, al posto del forum): da un parere con il permesso della persona si scrive una versione
 * anonima, lo specialista la approva con il suo nome, poi si pubblica. Si può ritirare in ogni momento.
 */
export function AdminQa() {
  const { data, error, reload } = useLoad<{ entries: { id: string; slug: string; title: string; status: string; physician: { displayName: string } | null; createdAt: string; isExample: boolean }[]; publishable: { id: string; specialty: string; question: string; answeredAt: string | null }[] }>("/api/v1/admin/domande");
  const [draft, setDraft] = useState<{ caseId: string; title: string; question: string; answer: string } | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const STATUS: Record<string, string> = { draft: "Da approvare (specialista)", approved: "Approvata", published: "Pubblicata", withdrawn: "Ritirata" };
  const setStatus = async (id: string, status: string) => {
    setMsg(null);
    try {
      await api(`/api/v1/admin/domande/${id}`, { method: "POST", body: { status } });
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Errore");
    }
    reload();
  };
  return (
    <Frame title="Domande e risposte" lead="Solo pareri con il permesso della persona. Riscrivi togliendo età precise, luoghi, date, nomi e ogni dettaglio raro. Poi lo specialista approva con il suo nome." error={error ?? msg}>
      <section aria-label="Pareri pubblicabili" className="space-y-4">
        <h2 className="area-h2">Pareri con il permesso di pubblicare</h2>
        {(data?.publishable ?? []).length === 0 ? <p className="empty-note">Nessuno, per ora.</p> : null}
        <ul className="grid gap-3">
          {(data?.publishable ?? []).map((c) => (
            <li key={c.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
              <span className="min-w-0">
                <b>{c.specialty}</b> <span className="meta">· {c.answeredAt ? formatDateTime(c.answeredAt) : ""}</span>
                <span className="block line-clamp-1 text-ink-soft">{c.question}</span>
              </span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setDraft({ caseId: c.id, title: "", question: "", answer: "" })}>
                Scrivi la versione anonima
              </button>
            </li>
          ))}
        </ul>
        {draft ? (
          <form
            className="form-card space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setMsg(null);
              try {
                await api("/api/v1/admin/domande", { method: "POST", body: draft });
                setDraft(null);
                reload();
              } catch (err) {
                setMsg(err instanceof Error ? err.message : "Errore");
              }
            }}
          >
            {(
              [
                ["title", "Titolo (una domanda chiara)", 1],
                ["question", "La domanda, anonima", 4],
                ["answer", "La risposta, generale", 7],
              ] as const
            ).map(([k, label, rows]) => (
              <div key={k}>
                <label htmlFor={`qa-${k}`} className="field-label">
                  {label}
                </label>
                <textarea id={`qa-${k}`} className="field-input" rows={rows} value={draft[k]} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} required />
              </div>
            ))}
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="btn btn-primary">
                Manda allo specialista per l’approvazione
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setDraft(null)}>
                Annulla
              </button>
            </div>
          </form>
        ) : null}
      </section>
      <section aria-label="Voci" className="mt-10">
        <Table
          label="Voci"
          head={["Titolo", "Specialista", "Stato", "Data", "Azioni"]}
          rows={(data?.entries ?? []).map((q) => [
            `${q.title}${q.isExample ? " (esempio)" : ""}`,
            q.physician?.displayName ?? "—",
            STATUS[q.status] ?? q.status,
            formatDateTime(q.createdAt),
            <span key="a" className="flex flex-wrap gap-2">
              {q.status === "approved" || q.status === "withdrawn" ? (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStatus(q.id, "published")}>
                  Pubblica
                </button>
              ) : null}
              {q.status === "published" ? (
                <button type="button" className="danger-link" onClick={() => setStatus(q.id, "withdrawn")}>
                  Ritira
                </button>
              ) : null}
            </span>,
          ])}
        />
      </section>
    </Frame>
  );
}

export function AdminOrders() {
  const { data, error } = useLoad<{ orders: { id: string; service: string; amountCents: number; status: string; provider: string; email: string; createdAt: string }[] }>("/api/v1/admin/ordini");
  return (
    <Frame title="Ordini" lead="Pagamenti simulati o in modalità test: nessun importo reale." error={error}>
      <Table label="Ordini" head={["Data", "Servizio", "Importo", "Stato", "Canale", "Utente"]} rows={(data?.orders ?? []).map((o) => [formatDateTime(o.createdAt), o.service, euro(o.amountCents), ORDER_STATUS_LABEL[o.status]?.label ?? o.status, o.provider, o.email])} />
    </Frame>
  );
}

export function AdminAudit() {
  const { data, error } = useLoad<{ entries: { id: string; actor: string; action: string; target: string | null; userId: string | null; createdAt: string }[] }>("/api/v1/admin/registro");
  return (
    <Frame title="Registro" lead="Ultime 200 voci del registro append-only: azione, attore e riferimento. Mai dati sanitari." error={error}>
      <Table label="Registro" head={["Data", "Attore", "Azione", "Riferimento", "Utente"]} rows={(data?.entries ?? []).map((e) => [formatDateTime(e.createdAt), e.actor, e.action, e.target ? <span key="t" className="tabular font-mono text-[0.9375rem]">{e.target.slice(0, 8)}…</span> : "—", e.userId ? <span key="u" className="tabular font-mono text-[0.9375rem]">{e.userId.slice(0, 8)}…</span> : "—"])} />
    </Frame>
  );
}

export function AdminConfig() {
  const { data, error } = useLoad<{ flags: Record<string, boolean>; payments: string; database: string; revisione?: string; public: { mode: string } }>("/api/v1/admin/configurazione");
  return (
    <Frame title="Configurazione" lead="Solo lettura: i gate si cambiano con le variabili d'ambiente, mai da qui." error={error}>
      {data ? (
        <>
          <dl className="stat-grid stat-grid-3">
            <div className="stat-card">
              <dt>Modalità</dt>
              <dd>{data.public.mode}</dd>
            </div>
            <div className="stat-card">
              <dt>Pagamenti</dt>
              <dd>{data.payments}</dd>
            </div>
            <div className="stat-card">
              <dt>Database</dt>
              <dd>{data.database}</dd>
            </div>
            <div className="stat-card">
              <dt>Revisione medica</dt>
              <dd>{data.revisione ?? "—"}</dd>
            </div>
          </dl>
          <h2 className="area-h2 mt-10">Interruttori dei servizi</h2>
          <p className="meta mt-2">Lo stato di ogni interruttore, così come lo legge il sito in questo momento.</p>
          <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(data.flags).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 rounded-[1.125rem] border border-line bg-paper px-4 py-3">
                <dt className="min-w-0 font-mono text-[0.9375rem] text-ink-soft [overflow-wrap:anywhere]">{k}</dt>
                <dd className={clsx("chip shrink-0", v ? "bg-marker-soft text-teal-deep" : "bg-mist text-muted")}>{v ? "attivo" : "spento"}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : null}
    </Frame>
  );
}

/** 5/12/2026 (punto 16): le recensioni si pubblicano solo con il permesso della persona e dopo la lettura dell'admin. */
export function AdminReviews() {
  const { data, error, reload } = useLoad<{ recensioni: { id: string; stelle: number; testo: string; nome: string | null; pubblicabile: boolean; approvata: boolean; data: string }[] }>("/api/v1/admin/recensioni");
  const [msg, setMsg] = useState<string | null>(null);
  const set = async (id: string, approva: boolean) => {
    try {
      await api("/api/v1/admin/recensioni", { method: "POST", body: { id, approva } });
      setMsg(null);
      reload();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Errore imprevisto.");
    }
  };
  return (
    <Frame title="Recensioni" lead="Vanno in pubblico solo quelle con il permesso della persona e dopo la tua lettura. Controlla che non contengano dati sanitari, nomi di altre persone o promesse di cura." error={error ?? msg}>
      <Table
        label="Recensioni"
        head={["Voto", "Testo", "Nome", "Permesso", "Stato", "Data", "Azioni"]}
        rows={(data?.recensioni ?? []).map((r) => [
          `${r.stelle}/5`,
          r.testo,
          r.nome ?? "—",
          r.pubblicabile ? "Sì" : "No",
          r.approvata ? "Pubblicata" : "Da leggere",
          formatDateTime(r.data),
          r.pubblicabile ? (
            <button key="a" type="button" className="btn btn-secondary btn-sm" onClick={() => set(r.id, !r.approvata)}>
              {r.approvata ? "Togli dal sito" : "Pubblica"}
            </button>
          ) : (
            "—"
          ),
        ])}
      />
    </Frame>
  );
}

/** 6/12/2026: le segnalazioni dei tester della beta chiusa, con la pagina e lo schermo da cui sono partite. */
export function AdminFeedback() {
  const { data, error, reload } = useLoad<{ segnalazioni: { id: string; page: string; kind: string; message: string; tester: string | null; viewport: string | null; status: string; createdAt: string }[] }>("/api/v1/admin/segnalazioni");
  const KIND: Record<string, string> = { bloccato: "Bloccato", "non-capisco": "Non capisce", errore: "Non funziona", idea: "Idea", "mi-piace": "Mi piace" };
  const set = async (id: string, status: string) => {
    await api("/api/v1/admin/segnalazioni", { method: "POST", body: { id, status } });
    reload();
  };
  const rows = data?.segnalazioni ?? [];
  return (
    <Frame title="Segnalazioni della beta" lead="Che cosa hanno trovato i tester, pagina per pagina. Le nuove in alto." error={error}>
      <Table
        label="Segnalazioni"
        head={["Data", "Tipo", "Pagina", "Che cosa", "Chi", "Stato"]}
        rows={rows.map((r) => [
          formatDateTime(r.createdAt),
          KIND[r.kind] ?? r.kind,
          <Link key="p" href={r.page} className="link">
            {r.page}
          </Link>,
          <span key="m" className="whitespace-pre-wrap">
            {r.message}
          </span>,
          `${r.tester ?? "—"}${r.viewport ? ` · ${r.viewport}` : ""}`,
          <select key="s" defaultValue={r.status} onChange={(e) => set(r.id, e.target.value)} className="field-input mt-0 min-h-11 text-base" aria-label="Stato">
            <option value="nuova">Nuova</option>
            <option value="vista">Vista</option>
            <option value="risolta">Risolta</option>
          </select>,
        ])}
      />
    </Frame>
  );
}
