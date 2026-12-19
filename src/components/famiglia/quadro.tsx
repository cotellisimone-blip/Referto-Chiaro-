"use client";
import "@/components/report/report.css";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BellRing, CalendarPlus, Equal, FilePlus2, LineChart, NotebookPen, Sparkles } from "lucide-react";
import { api } from "@/components/area/api";
import { fmtDate, type Timeline } from "@/domain/famiglia/nel-tempo";
import { SELF_ID } from "@/domain/famiglia/persone";
import { todayIso, whenLabel, type Promemoria } from "@/domain/famiglia/promemoria";
import { buildQuadro, VERSO_TESTO, type EsameQuadro } from "@/domain/famiglia/quadro";
import type { VoceDiario } from "@/domain/diari/voci";
import { DateBlock } from "./promemoria";
import { PersonaSwitcher, useIsDemo, usePersone } from "./shared";
import { DemoHistoryButton } from "./demo-history";
import { NotificheTelefono } from "@/components/area/notifiche-telefono";

/** Mini grafico: solo la forma della linea, senza assi. I numeri veri sono scritti accanto. */
function Linea({ v }: { v: number[] }) {
  if (v.length < 2) return null;
  const min = Math.min(...v);
  const max = Math.max(...v);
  const span = max - min || 1;
  const pts = v.map((x, i) => `${(i / (v.length - 1)) * 88 + 4},${30 - ((x - min) / span) * 24}`).join(" ");
  return (
    <svg viewBox="0 0 96 34" className="qd-linea" aria-hidden focusable="false">
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts.split(" ").at(-1)!.split(",")[0]} cy={pts.split(" ").at(-1)!.split(",")[1]} r="3.5" fill="currentColor" />
    </svg>
  );
}

const VERSO_ICON = { su: ArrowUpRight, giu: ArrowDownRight, uguale: Equal } as const;

function Esame({ e, persona }: { e: EsameQuadro; persona: string }) {
  const Icon = e.versoPrima ? VERSO_ICON[e.versoPrima] : null;
  return (
    <li className={`qd-esame${e.fuori ? " is-out" : ""}`} data-testid="quadro-esame">
      <div className="min-w-0">
        <p className="qd-esame-nome">{e.name}</p>
        <p className="qd-esame-valore">
          <b>{e.last.valueRaw}</b> {e.unit}
        </p>
        <p className="qd-esame-nota">
          {fmtDate(e.last.date)} · {e.posizione}
        </p>
        {e.versoPrima && Icon ? (
          <p className="qd-esame-verso">
            <Icon aria-hidden className="h-4 w-4 shrink-0" /> {VERSO_TESTO[e.versoPrima]}
          </p>
        ) : null}
      </div>
      <Linea v={e.valori} />
      <Link href={`/area-personale/nel-tempo${persona === SELF_ID ? "" : `?persona=${persona}`}#${e.key}`} className="qd-esame-link">
        <span className="sr-only">Vedi {e.name} nel tempo</span>
        <ArrowRight aria-hidden className="h-5 w-5" />
      </Link>
    </li>
  );
}

export function QuadroSalute() {
  const params = useSearchParams();
  const router = useRouter();
  const { persone, reload } = usePersone();
  const demo = useIsDemo();
  const [persona, setPersona] = useState(params.get("persona") ?? SELF_ID);
  const [dati, setDati] = useState<{ persona: string; timeline: Timeline; promemoria: Promemoria[]; voci: VoceDiario[] } | null>(null);
  const [errore, setErrore] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [salvati, setSalvati] = useState<Record<string, string>>({});

  useEffect(() => {
    let alive = true;
    const q = encodeURIComponent(persona);
    Promise.all([
      api<{ timeline: Timeline }>(`/api/v1/area/nel-tempo?persona=${q}`),
      api<{ promemoria: Promemoria[] }>("/api/v1/area/promemoria"),
      api<{ voci: VoceDiario[] }>(`/api/v1/area/diari?persona=${q}`).catch(() => ({ voci: [] as VoceDiario[] })),
    ])
      .then(([t, p, d]) => alive && setDati({ persona, timeline: t.timeline, promemoria: p.promemoria, voci: d.voci }))
      .catch((e) => alive && setErrore(e instanceof Error ? e.message : "Errore"));
    return () => {
      alive = false;
    };
  }, [persona, tick]);

  const fresh = dati && dati.persona === persona ? dati : null;
  const today = todayIso();
  const q = useMemo(() => (fresh ? buildQuadro({ ...fresh, today }) : null), [fresh, today]);
  const current = persone?.find((p) => p.id === persona) ?? null;
  const who = !current || current.relation === "io" ? null : current.name;
  const conPersona = (h: string) => (persona === SELF_ID ? h : `${h}${h.includes("?") ? "&" : "?"}persona=${persona}`);

  function choose(id: string) {
    setPersona(id);
    router.replace(id === SELF_ID ? "/area-personale/quadro" : `/area-personale/quadro?persona=${id}`);
  }

  async function segna(doc: { documentId: string; title: string }, mesi: number) {
    const d = new Date();
    d.setMonth(d.getMonth() + mesi);
    const due = d.toISOString().slice(0, 10);
    try {
      await api("/api/v1/area/promemoria", {
        method: "POST",
        body: { kind: "controllo", title: `Rifare: ${doc.title}`.slice(0, 80), dueDate: due, profileId: persona === SELF_ID ? null : persona },
      });
      setSalvati((s) => ({ ...s, [doc.documentId]: due }));
    } catch (e) {
      setErrore(e instanceof Error ? e.message : "Non è stato possibile salvare.");
    }
  }

  if (errore)
    return (
      <p role="alert" className="field-error">
        {errore}
      </p>
    );

  return (
    <div data-testid="quadro">
      <p className="eyebrow">In una pagina</p>
      <h1 className="area-title mt-3">{who ? `La salute di ${who}, in una pagina.` : "La tua salute, in una pagina."}</h1>
      <p className="area-lead">Gli ultimi numeri dei referti, le prossime date e i diari, tutti qui. Non diciamo se un numero va bene o male: ti aiutiamo a parlarne con il medico.</p>

      {persone && persone.length > 1 ? (
        <div className="mt-6">
          <PersonaSwitcher persone={persone} current={persona} onChange={choose} label="Di chi vuoi vedere il quadro?" />
        </div>
      ) : null}

      {!q ? (
        <div className="mt-8 h-64 animate-pulse rounded-2xl bg-mist" aria-busy="true" />
      ) : (
        <>
          <ul className="qd-numeri" aria-label="In breve">
            <li>
              <b>{q.referti}</b> {q.referti === 1 ? "referto" : "referti"}
            </li>
            <li>
              <b>{q.esami.length}</b> {q.esami.length === 1 ? "esame" : "esami"}
            </li>
            <li>
              <b>{q.prossimi.length}</b> {q.prossimi.length === 1 ? "data segnata" : "date segnate"}
            </li>
          </ul>

          {/* 1. Le prossime date */}
          <section className="qd-sez" aria-labelledby="qd-date">
            <h2 id="qd-date" className="area-h2 flex items-center gap-2">
              <BellRing aria-hidden className="h-5 w-5 text-teal" /> Le prossime date
            </h2>
            {q.prossimi.length ? (
              <ul className="qd-date" data-testid="quadro-prossimi">
                {q.prossimi.slice(0, 3).map((p) => (
                  <li key={p.id}>
                    <DateBlock iso={p.dueDate} />
                    <div className="min-w-0">
                      <p className="qd-data-quando">{whenLabel(p.dueDate, today)}</p>
                      <p className="qd-data-titolo">{p.title}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="form-card-text">Nessuna data segnata. Se il medico ti ha detto quando tornare o rifare un esame, segnalo: ti avvisiamo prima.</p>
            )}
            {q.passati ? (
              <p className="qd-nota">
                {q.passati === 1 ? "C'è una data passata" : `Ci sono ${q.passati} date passate`} ancora da segnare come fatte.
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={conPersona("/area-personale/promemoria")} className="btn btn-secondary">
                <CalendarPlus aria-hidden className="h-5 w-5" /> Tutti i promemoria
              </Link>
            </div>
            <NotificheTelefono />
          </section>

          {/* 2. Referti senza una data per rifarli */}
          {q.senzaData.length ? (
            <section className="qd-sez" aria-labelledby="qd-rifare" data-testid="quadro-senza-data">
              <h2 id="qd-rifare" className="area-h2">Quando li rifai?</h2>
              <p className="form-card-text">Questi referti non hanno ancora una data. La sceglie il medico, non noi: se te l&apos;ha detta, segnala con un tocco.</p>
              <ul className="qd-rifare">
                {q.senzaData.slice(0, 4).map((d) => (
                  <li key={d.documentId}>
                    <p className="qd-data-titolo">{d.title}</p>
                    <p className="qd-nota">Ultimo: {fmtDate(d.date)}</p>
                    {salvati[d.documentId] ? (
                      <p className="mt-2 font-semibold text-sage-deep" role="status">
                        Segnato per il {fmtDate(salvati[d.documentId])}. Ti avvisiamo tre giorni prima.
                      </p>
                    ) : (
                      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Quando rifai: ${d.title}`}>
                        {[3, 6, 12].map((m) => (
                          <button key={m} type="button" className="btn btn-secondary btn-sm" onClick={() => void segna(d, m)}>
                            {m === 12 ? "Tra un anno" : `Tra ${m} mesi`}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* 3. I numeri */}
          <section className="qd-sez" aria-labelledby="qd-esami">
            <h2 id="qd-esami" className="area-h2 flex items-center gap-2">
              <LineChart aria-hidden className="h-5 w-5 text-teal" /> I numeri, l&apos;ultimo per esame
            </h2>
            {q.esami.length ? (
              <>
                {q.fuoriCount ? (
                  <p className="qd-nota">
                    {q.fuoriCount === 1 ? "Un esame ha" : `${q.fuoriCount} esami hanno`} l&apos;ultimo valore fuori dall&apos;intervallo stampato dal laboratorio: sono in cima. È una domanda da fare al medico, non una diagnosi.
                  </p>
                ) : null}
                <ul className="qd-esami">
                  {q.esami.slice(0, 8).map((e) => (
                    <Esame key={e.key} e={e} persona={persona} />
                  ))}
                </ul>
                <Link href={conPersona("/area-personale/nel-tempo")} className="qd-tutti">
                  {q.esami.length > 8 ? `Tutti i ${q.esami.length} esami, nel tempo` : "Vedi i grafici nel tempo"} <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </>
            ) : (
              <div className="mt-3">
                <p className="form-card-text">Ancora nessun referto confermato per questa persona.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href={conPersona("/area-personale/nuovo")} className="btn btn-primary">
                    <FilePlus2 aria-hidden className="h-5 w-5" /> Aggiungi un referto
                  </Link>
                  {demo ? (
                    <DemoHistoryButton
                      onDone={() => {
                        void reload();
                        setTick((x) => x + 1);
                      }}
                    />
                  ) : null}
                </div>
              </div>
            )}
          </section>

          {/* 4. I diari */}
          <section className="qd-sez" aria-labelledby="qd-diari">
            <h2 id="qd-diari" className="area-h2 flex items-center gap-2">
              <NotebookPen aria-hidden className="h-5 w-5 text-teal" /> I diari
            </h2>
            {q.diari.length ? (
              <ul className="qd-diari">
                {q.diari.map((d) => (
                  <li key={d.slug}>
                    <Link href={conPersona(`/area-personale/diari/${d.slug}`)}>
                      <b>{d.nome}</b>
                      <span>
                        {d.ultimi7 ? `${d.ultimi7} ${d.ultimi7 === 1 ? "misura" : "misure"} negli ultimi 7 giorni` : `Ultima il ${fmtDate(d.ultima)}`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="form-card-text">
                Nessun diario ancora. Pressione, glicemia, sonno, peso e altri: si compilano dal telefono e il foglio per il medico lo facciamo noi.{" "}
                <Link href={conPersona("/area-personale/diari")} className="link">
                  Apri i diari
                </Link>
              </p>
            )}
          </section>

          <section className="qd-sez qd-visita" aria-labelledby="qd-visita">
            <h2 id="qd-visita" className="area-h2 flex items-center gap-2">
              <Sparkles aria-hidden className="h-5 w-5 text-teal" /> Hai una visita?
            </h2>
            <p className="form-card-text">Il foglio con le domande nate dai tuoi referti, da portare al medico.</p>
            <Link href="/strumenti/preparati-alla-visita" className="btn btn-secondary mt-4">
              Prepara la visita <ArrowRight aria-hidden className="h-5 w-5" />
            </Link>
          </section>
        </>
      )}
    </div>
  );
}
