"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import {
  ArrowRight,
  BellRing,
  FilePlus2,
  FileText,
  FolderOpen,
  LineChart,
  ListChecks,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { IllustrationDossier } from "@/components/brand/illustrations";
import { DiariCruscotto } from "@/components/diari/cruscotto";
import { api, formatDateTime } from "./api";
import { StatusChip } from "./status-chip";
import {
  PersonaAvatar,
  personaName,
  usePersone,
} from "@/components/famiglia/shared";
import { personaSubtitle } from "@/domain/famiglia/persone";
import {
  daysBetween,
  todayIso,
  whenLabel,
  type Promemoria,
} from "@/domain/famiglia/promemoria";

interface Doc {
  id: string;
  title: string;
  status: string;
  profileId?: string | null;
  createdAt: string;
  updatedAt: string;
  observationCount: number | null;
  errorMessage: string | null;
  /** Referto uguale già presente per la stessa persona (stessa data, stesse righe). */
  twinOf?: string | null;
}
interface Rep {
  id: string;
  documentId: string;
  service: string;
  status: string;
  createdAt: string;
}
interface Dossier {
  id: string;
  title: string;
  status: string;
  createdAt: string;
}

const ACTIVE = new Set(["queued", "extracting", "processing"]);
const STEPS = [
  "Letto",
  "Controllato",
  "Servizio scelto",
  "Report pronto",
] as const;

/** Avanzamento di un referto in 4 tacche, dallo stato salvato: quante sono piene e quale sta lavorando. */
function progress(d: Doc, reps: Rep[]) {
  const ready = reps.some((r) => r.status === "ready");
  const working = reps.some((r) => ACTIVE.has(r.status));
  const read = !ACTIVE.has(d.status) && d.status !== "error";
  const checked = d.status === "verified" || reps.length > 0;
  const chosen = reps.length > 0;
  const on = [read, checked, chosen, ready];
  const live = ACTIVE.has(d.status) ? 0 : working ? 3 : -1;
  return { on, live, count: on.filter(Boolean).length, ready, working };
}

/**
 * Cruscotto dell'area personale: riepilogo in tessere, il prossimo passo suggerito, i referti con
 * l'avanzamento a tacche e i dossier. Si aggiorna da solo finché c'è un lavoro in coda.
 */
export function DocumentsDashboard() {
  const [data, setData] = useState<{ documents: Doc[]; reports: Rep[] } | null>(
    null,
  );
  const [dossiers, setDossiers] = useState<Dossier[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { persone } = usePersone();
  const [reminders, setReminders] = useState<Promemoria[]>([]);

  useEffect(() => {
    api<{ promemoria: Promemoria[] }>("/api/v1/area/promemoria")
      .then((r) => setReminders(r.promemoria.filter((x) => !x.doneAt)))
      .catch(() => setReminders([]));
  }, []);

  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = async () => {
      try {
        const [d, ds] = await Promise.all([
          api<{ documents: Doc[]; reports: Rep[] }>("/api/v1/area/documents"),
          api<{ dossiers: Dossier[] }>("/api/v1/area/dossiers").catch(() => ({
            dossiers: [] as Dossier[],
          })),
        ]);
        if (!alive) return;
        setData(d);
        setDossiers(ds.dossiers);
        if (
          d.documents.some((x) => ACTIVE.has(x.status)) ||
          d.reports.some((r) => ACTIVE.has(r.status))
        )
          timer = setTimeout(load, 1500);
      } catch (e) {
        if (alive) setError(e instanceof Error ? e.message : "Errore");
      }
    };
    void load();
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
    };
  }, []);

  const summary = useMemo(() => {
    if (!data) return null;
    const docs = data.documents;
    const readyCount = docs.filter((d) =>
      data.reports.some((r) => r.documentId === d.id && r.status === "ready"),
    ).length;
    const toCheck = docs.filter((d) => d.status === "needs-verification");
    const toChoose = docs.filter(
      (d) =>
        d.status === "verified" &&
        !data.reports.some((r) => r.documentId === d.id),
    );
    const working = docs.filter(
      (d) =>
        ACTIVE.has(d.status) ||
        data.reports.some((r) => r.documentId === d.id && ACTIVE.has(r.status)),
    );
    const readyDocs = docs.filter((d) =>
      data.reports.some((r) => r.documentId === d.id && r.status === "ready"),
    );
    let next: { title: string; text: string; href: string; cta: string };
    // Famiglia: una visita entro una settimana passa davanti a tutto tranne i valori da controllare.
    const visit = reminders.find(
      (r) =>
        r.kind === "visita" &&
        daysBetween(todayIso(), r.dueDate) >= 0 &&
        daysBetween(todayIso(), r.dueDate) <= 7,
    );
    const visitWho = visit ? personaName(persone, visit.profileId) : "";
    // 3/12/2026 (B9, «Il tuo prossimo passo»): anche un controllo o un riordino entro una settimana, e il prossimo
    // controllo da segnare quando il report è pronto da qualche giorno e non c'è ancora un promemoria.
    const soon = reminders.find((r) => r.kind !== "visita" && !r.doneAt && daysBetween(todayIso(), r.dueDate) >= 0 && daysBetween(todayIso(), r.dueDate) <= 7);
    const senzaControllo = !reminders.some((r) => r.kind === "controllo" && !r.doneAt);
    const vecchio = readyDocs.find((d) => daysBetween(d.updatedAt.slice(0, 10), todayIso()) >= 2);
    if (!toCheck[0] && visit)
      next = {
        title: `${whenLabel(visit.dueDate)}: ${visit.title}`,
        text: `${visit.questions.length ? `${visit.questions.length} ${visit.questions.length === 1 ? "domanda è pronta" : "domande sono pronte"}` : "Prepara le domande"} per ${visitWho === "Tu" ? "la tua visita" : `la visita di ${visitWho}`}, con gli ultimi numeri accanto. Stampalo o mostralo dal telefono.`,
        href: `/area-personale/promemoria/${visit.id}`,
        cta: "Apri il foglio per la visita",
      };
    else if (toCheck[0])
      next = {
        title: "Controlla i valori letti",
        text: `«${toCheck[0].title}» aspetta la tua conferma, valore per valore. Spieghiamo solo quelli che confermi.`,
        href: `/area-personale/documenti/${toCheck[0].id}`,
        cta: "Controlla i valori",
      };
    else if (toChoose[0])
      next = {
        title: "Scegli il servizio",
        text: `I valori di «${toChoose[0].title}» sono confermati. Scegli che cosa vuoi ricevere.`,
        href: `/area-personale/documenti/${toChoose[0].id}`,
        cta: "Scegli il servizio",
      };
    else if (working[0])
      next = {
        title: "Stiamo lavorando",
        text: `«${working[0].title}» è in elaborazione. Questa pagina si aggiorna da sola.`,
        href: `/area-personale/documenti/${working[0].id}`,
        cta: "Segui l'avanzamento",
      };
    else if (soon)
      next = {
        title: `${whenLabel(soon.dueDate)}: ${soon.title}`,
        text: "Te lo eri segnato. Quando è fatto, segnalo come fatto: la lista resta in ordine.",
        href: "/area-personale/promemoria",
        cta: "Apri i promemoria",
      };
    else if (vecchio && senzaControllo)
      next = {
        title: "Quando rifai gli esami?",
        text: `Se il medico ti ha detto quando ripetere gli esami di «${vecchio.title}», segnalo: ti avvisiamo tre giorni prima e al prossimo referto lo mettiamo accanto a questo.`,
        href: "/area-personale/promemoria?nuovo=controllo",
        cta: "Segna il prossimo controllo",
      };
    else if (readyDocs.length >= 2 && dossiers.length === 0)
      next = {
        title: "Crea il primo dossier",
        text: "Hai almeno due report pronti: mettili insieme per vedere gli stessi esami nel tempo.",
        href: "/area-personale/dossier/nuovo",
        cta: "Crea un dossier",
      };
    else if (readyDocs[0])
      next = {
        title: "Il report è pronto",
        text: `Apri «${readyDocs[0].title}»: spiegazioni, valori con la riga di origine e domande per la visita. Puoi scaricare il PDF.`,
        href: `/area-personale/documenti/${readyDocs[0].id}`,
        cta: "Apri il report",
      };
    else
      next = {
        title: "Aggiungi un referto",
        text: "Parti da un referto di esempio e segui il percorso completo.",
        href: "/area-personale/nuovo",
        cta: "Aggiungi un referto",
      };
    const recent = [...docs]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 4);
    return { readyCount, toCheck: toCheck.length, next, recent };
  }, [data, dossiers, reminders, persone]);

  if (error)
    return (
      <p role="alert" className="text-danger">
        {error}
      </p>
    );
  if (!data || !summary)
    return (
      <div
        className="h-48 animate-pulse rounded-2xl bg-mist"
        aria-busy="true"
      />
    );

  if (data.documents.length === 0) {
    // 22/11/2026: anche senza referti, i diari restano in vista: si possono usare da soli.
    return (
      <>
        <div className="card grain grid gap-8 overflow-hidden p-6 sm:p-10 lg:grid-cols-[1fr_0.7fr] lg:items-center">
          <div>
            <p className="eyebrow">Il tuo archivio</p>
            <h1 className="area-title mt-3">Nessun referto, per ora.</h1>
            <p className="area-lead">
              Aggiungi un referto di esempio e segui il percorso completo:
              lettura, controllo dei valori, spiegazione e PDF.
            </p>
            <Link
              href="/area-personale/nuovo"
              className="btn btn-primary btn-lg mt-6"
            >
              <FilePlus2 aria-hidden className="h-5 w-5" /> Aggiungi un referto
            </Link>
          </div>
          <div className="mx-auto w-full max-w-[300px]">
            <IllustrationDossier />
          </div>
        </div>
        <DiariCruscotto />
      </>
    );
  }

  const n = (v: number, one: string, many: string) => (v === 1 ? one : many);
  const tiles = [
    {
      label: n(data.documents.length, "referto", "referti"),
      value: data.documents.length,
      icon: FileText,
      href: "#referti",
    },
    {
      label: n(summary.readyCount, "report pronto", "report pronti"),
      value: summary.readyCount,
      icon: Sparkles,
      href: "#referti",
    },
    {
      label: "da controllare",
      value: summary.toCheck,
      icon: ListChecks,
      href: "#referti",
      warn: summary.toCheck > 0,
    },
    {
      label: "dossier",
      value: dossiers.length,
      icon: FolderOpen,
      href: "/area-personale/dossier",
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Il tuo spazio</p>
          <h1 className="area-title mt-3">
            I tuoi <em>referti</em>
          </h1>
          <p className="area-lead">
            Ogni documento mostra a che punto è. Apri un referto per continuare
            da dove eri rimasto.
          </p>
        </div>
        <Link href="/area-personale/nuovo" className="btn btn-primary">
          <FilePlus2 aria-hidden className="h-5 w-5" /> Nuovo referto
        </Link>
      </div>

      {/* Ciclo 3, fase 2: prima il prossimo passo, poi un riepilogo in una riga (al posto di quattro tessere che
          su telefono occupavano uno schermo intero). */}
      <section
        aria-labelledby="prossimo-titolo"
        className="form-card form-card-accent mt-6 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
        data-testid="prossimo-passo"
      >
        <div className="min-w-0">
          <p className="eyebrow">Prossimo passo</p>
          <h2 id="prossimo-titolo" className="form-card-title mt-3">
            {summary.next.title}
          </h2>
          <p className="form-card-text">{summary.next.text}</p>
        </div>
        <Link
          href={summary.next.href}
          className="btn btn-primary btn-lg sm:whitespace-nowrap"
        >
          {summary.next.cta}{" "}
          <ArrowRight aria-hidden className="btn-arrow h-5 w-5" />
        </Link>
      </section>

      <ul
        className="mt-5 flex flex-wrap gap-2"
        aria-label="Riepilogo"
        data-testid="riepilogo"
      >
        {tiles.map(({ label, value, icon: Icon, href, warn }) => (
          <li key={label}>
            <Link
              href={href}
              className={clsx(
                "inline-flex min-h-11 items-center gap-2 rounded-full border bg-paper px-4 text-[0.9375rem] font-semibold transition-colors hover:border-teal",
                warn ? "border-warn/40 text-warn" : "border-line text-ink",
              )}
            >
              <Icon
                aria-hidden
                className={clsx("h-4 w-4", warn ? "text-warn" : "text-teal")}
              />
              <span className="tabular">{value}</span> {label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Salute nel tempo e famiglia (13/11/2026): chi segui e che cosa arriva. */}
      <section
        aria-labelledby="famiglia-titolo"
        className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
        data-testid="famiglia-cruscotto"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="famiglia-titolo" className="area-h2">
              La tua famiglia
            </h2>
            <Link
              href="/area-personale/famiglia"
              className="link inline-flex min-h-11 items-center text-[1.0625rem] font-semibold"
            >
              {persone && persone.length > 1
                ? "Gestisci"
                : "Aggiungi un familiare"}
            </Link>
          </div>
          <ul className="fam-strip mt-4">
            {(persone ?? []).map((p, i) => (
              <li key={p.id} className="min-w-0">
                <Link
                  href={
                    p.relation === "io"
                      ? "/area-personale/nel-tempo"
                      : `/area-personale/nel-tempo?persona=${p.id}`
                  }
                  className="fam-strip-item"
                >
                  <PersonaAvatar persona={p} index={i - 1} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[1.0625rem] font-bold text-ink">
                      {p.relation === "io" ? "Tu" : p.name}
                    </span>
                    <span className="block truncate text-[0.9375rem] text-muted">
                      {p.documentCount}{" "}
                      {p.documentCount === 1 ? "referto" : "referti"} ·{" "}
                      {personaSubtitle(p)}
                    </span>
                  </span>
                  <LineChart
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-teal"
                  />
                </Link>
              </li>
            ))}
            {persone && persone.length < 2 ? (
              <li className="min-w-0">
                <Link
                  href="/area-personale/famiglia"
                  className="fam-strip-item border-dashed text-teal-deep"
                >
                  <span
                    aria-hidden
                    className="persona-avatar persona-avatar-md persona-tone-4"
                  >
                    <UserPlus className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1 text-[1.0625rem] font-bold">
                    Segui un genitore o un figlio
                  </span>
                </Link>
              </li>
            ) : null}
          </ul>
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="area-h2">Prossimi promemoria</h2>
            <Link
              href="/area-personale/promemoria"
              className="link inline-flex min-h-11 items-center text-[1.0625rem] font-semibold"
            >
              Tutti
            </Link>
          </div>
          {reminders.length ? (
            <ul className="mt-4 space-y-2">
              {reminders.slice(0, 3).map((r) => (
                <li key={r.id}>
                  <Link
                    href={
                      r.kind === "visita"
                        ? `/area-personale/promemoria/${r.id}`
                        : "/area-personale/promemoria"
                    }
                    className="fam-strip-item"
                  >
                    <BellRing
                      aria-hidden
                      className="h-5 w-5 shrink-0 text-teal"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[1.0625rem] font-bold text-ink">
                        {r.title}
                      </span>
                      <span className="block truncate text-[0.9375rem] text-muted">
                        {whenLabel(r.dueDate)} ·{" "}
                        {personaName(persone, r.profileId) === "Tu"
                          ? "per te"
                          : `per ${personaName(persone, r.profileId)}`}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-note mt-4">
              Nessun promemoria.{" "}
              <Link
                href="/area-personale/promemoria?nuovo=visita"
                className="link font-semibold"
              >
                Aggiungi una visita
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* 22/11/2026: i diari della salute, nella pagina personale (scelta di Simone: non nella home pubblica). */}
      <DiariCruscotto />

      {/* Elenco referti */}
      <h2 id="referti" className="area-h2 mt-12 scroll-mt-28">
        Tutti i referti
      </h2>
      <ul
        className="mt-4 grid gap-4 md:grid-cols-2"
        aria-label="Elenco dei referti"
      >
        {data.documents.map((d) => {
          const reps = data.reports.filter((r) => r.documentId === d.id);
          const ready = reps.find((r) => r.status === "ready");
          const active = reps.find((r) => ACTIVE.has(r.status));
          const status = active ? active.status : d.status;
          const p = progress(d, reps);
          return (
            <li
              key={d.id}
              className="card card-lift card-glow wow-stack relative flex flex-col p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="area-h2 text-[1.375rem]">{d.title}</h3>
                <StatusChip status={status} />
              </div>
              <p className="meta mt-2">
                {d.profileId ? (
                  <strong className="text-ink">
                    {personaName(persone, d.profileId)} ·{" "}
                  </strong>
                ) : null}
                Aggiunto il {formatDateTime(d.createdAt)}
                {d.observationCount
                  ? ` · ${d.observationCount} voci lette`
                  : ""}
              </p>
              {d.twinOf ? (
                <p className="twin-note mt-3" data-testid="doppione">
                  Uguale a un referto che hai già: nei numeri nel tempo conta
                  una volta sola.
                </p>
              ) : null}
              <div
                className="mt-4"
                aria-label={`Avanzamento: ${p.count} passaggi su ${STEPS.length} completati`}
                role="img"
              >
                <div className="ticks">
                  {STEPS.map((s, i) => (
                    <span key={s} data-on={p.on[i]} data-live={p.live === i} />
                  ))}
                </div>
                <p
                  aria-hidden
                  className="mt-2 flex justify-between text-[0.9375rem] font-semibold text-muted"
                >
                  <span>
                    {STEPS[Math.max(0, Math.min(p.count, STEPS.length) - 1)]}
                  </span>
                  <span className="tabular">
                    {p.count}/{STEPS.length}
                  </span>
                </p>
              </div>
              {d.errorMessage ? (
                <p className="field-error mt-3">{d.errorMessage}</p>
              ) : null}
              <div className="mt-auto pt-5">
                <Link
                  href={`/area-personale/documenti/${d.id}`}
                  className={clsx(
                    "btn w-full sm:w-auto",
                    d.status === "needs-verification" &&
                      summary.next.href !== `/area-personale/documenti/${d.id}`
                      ? "btn-primary"
                      : "btn-secondary",
                  )}
                >
                  {d.status === "needs-verification"
                    ? "Controlla i valori"
                    : d.status === "verified" && !active && !ready
                      ? "Scegli il servizio"
                      : ready
                        ? "Apri il report"
                        : "Apri"}
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Dossier */}
      <section aria-labelledby="dossier-titolo" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="dossier-titolo" className="area-h2">
            I tuoi dossier
          </h2>
          <Link
            href="/area-personale/dossier"
            className="link inline-flex min-h-11 items-center text-[1.0625rem] font-semibold"
          >
            Tutti i dossier
          </Link>
        </div>
        {dossiers.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {dossiers.slice(0, 3).map((x) => (
              <li key={x.id}>
                <Link
                  href={`/area-personale/dossier/${x.id}`}
                  className="card card-lift flex items-center gap-4 p-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mist">
                    <FolderOpen aria-hidden className="h-6 w-6 text-teal" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[1.0625rem] font-bold text-ink">
                      {x.title}
                    </span>
                    <span className="block text-base text-muted">
                      {formatDateTime(x.createdAt)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-[var(--radius-lg)] border border-dashed border-muted/40 bg-paper px-5 py-4 text-[1.0625rem] text-ink-soft">
            Un dossier mette insieme due o più report pronti e mostra gli stessi
            esami uno accanto all&apos;altro.{" "}
            {summary.readyCount >= 2 ? (
              <Link
                href="/area-personale/dossier/nuovo"
                className="link font-semibold"
              >
                Crea il primo dossier
              </Link>
            ) : (
              "Servono almeno due report pronti."
            )}
          </p>
        )}
      </section>
    </div>
  );
}
