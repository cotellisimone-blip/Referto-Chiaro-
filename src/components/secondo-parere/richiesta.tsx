"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CircleHelp, FileText, Loader2, Lock, Plus, Send, Trash2, Users } from "lucide-react";
import { api } from "@/components/area/api";
import { SimulationNotice } from "@/components/area/cases";
import { ALLEGATI_ESEMPIO, ESEMPIO_LABEL } from "@/domain/secondo-parere/esempi";
import { RACCONTO_LIMITI, raccontoValido, type Racconto } from "@/domain/secondo-parere/parere";
import { GIORNI_MAX, forchettaLabel, vociLabel } from "@/domain/secondo-parere/prezzi";
import type { PublicPhysician } from "@/domain/secondo-parere/pubblico";
import { DOMANDE_GUIDA, SPECIALITA, specialita } from "@/domain/secondo-parere/specialita";
import { Avatar, SpecIcon } from "./parts";

/**
 * La richiesta di secondo parere in cinque passi (6/12/2026): specialità, racconto, documenti, specialista, invio.
 * Inviare è gratis: si paga solo dopo che lo specialista ha accettato. La bozza resta sul telefono (sessionStorage)
 * finché non si invia, così un ritorno indietro o un accesso a metà non fanno perdere niente.
 */

export const SCELTA_KEY = "cp-parere-scelta";
const BOZZA_KEY = "cp-parere-bozza";
const PASSI = ["Specialità", "Il tuo caso", "Documenti", "Specialista", "Invio"] as const;

type Doc = { id: string; title: string; status: string; sourceKind?: "synthetic" | "upload" };
type Bozza = { spec: string | null; story: Racconto; docs: string[]; examples: string[]; medico: string | null };

const VUOTA: Bozza = { spec: null, story: { detto: "", proposto: "", farmaci: "", domande: [""] }, docs: [], examples: [], medico: null };
const euro = (c: number) => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100);

export function RichiestaParere() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [b, setB] = useState<Bozza>(VUOTA);
  const [specUnknown, setSpecUnknown] = useState(false);
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [medici, setMedici] = useState<PublicPhysician[] | null>(null);
  const [triage, setTriage] = useState(false);
  const [simulated, setSimulated] = useState(true);
  const [share, setShare] = useState(false);
  const [ack, setAck] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Bozza e scelta arrivate dalla pagina pubblica (?medico=… / ?specialita=…), anche dopo l'accesso.
  useEffect(() => {
    let draft: Bozza = VUOTA;
    try {
      const raw = sessionStorage.getItem(BOZZA_KEY);
      if (raw) draft = { ...VUOTA, ...(JSON.parse(raw) as Bozza) };
    } catch {
      /* bozza illeggibile: si riparte */
    }
    const q = new URLSearchParams(window.location.search);
    let scelta: { medico?: string | null; specialita?: string | null } = {};
    try {
      scelta = JSON.parse(sessionStorage.getItem(SCELTA_KEY) ?? "{}");
      sessionStorage.removeItem(SCELTA_KEY);
    } catch {
      /* niente */
    }
    const sp = q.get("specialita") ?? scelta.specialita ?? null;
    const md = q.get("medico") ?? scelta.medico ?? null;
    if (sp && specialita(sp)) draft = { ...draft, spec: sp };
    if (md) draft = { ...draft, medico: md };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lettura una tantum dal telefono
    setB(draft);
    Promise.all([api<{ documents: Doc[] }>("/api/v1/area/documents"), api<{ physicians: PublicPhysician[]; triageAvailable: boolean; simulated: boolean }>("/api/v1/area/medici")])
      .then(([d, m]) => {
        setSimulated(m.simulated);
        setDocs(d.documents.filter((x) => ["verified", "ready"].includes(x.status) && (!m.simulated || x.sourceKind !== "upload")));
        setMedici(m.physicians);
        setTriage(m.triageAvailable);
        // Specialista scelto dal profilo: la sua specialità è già decisa.
        const chosen = md ? m.physicians.find((p) => p.slug === md || p.id === md) : null;
        if (chosen) setB((x) => ({ ...x, medico: chosen.id, spec: chosen.specialtySlug ?? x.spec }));
        else if (md) setB((x) => ({ ...x, medico: null }));
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Errore"));
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(BOZZA_KEY, JSON.stringify(b));
    } catch {
      /* spazio pieno o privato: pazienza */
    }
  }, [b]);

  const spec = specialita(b.spec);
  const disponibili = useMemo(() => (medici ?? []).filter((p) => !p.paused && (!spec || p.specialtySlug === spec.slug)), [medici, spec]);
  const scelto = (medici ?? []).find((p) => p.id === b.medico) ?? null;
  const esempi = ALLEGATI_ESEMPIO.filter((e) => !spec || !e.specialtySlug || e.specialtySlug === spec.slug);
  const nDocs = b.docs.length + b.examples.length;
  const storyOk = raccontoValido({ ...b.story, domande: b.story.domande.filter((d) => d.trim()) });

  const canNext = [Boolean(b.spec) || specUnknown, storyOk, nDocs > 0, Boolean(b.medico) || triage, share && (ack || !simulated)][step];

  function go(n: number) {
    setError(null);
    setStep(n);
    if (typeof window !== "undefined") document.getElementById("richiesta-titolo")?.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  async function invia() {
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ id: string }>("/api/v1/area/casi", {
        method: "POST",
        body: {
          specialtySlug: b.spec,
          story: { ...b.story, domande: b.story.domande.map((d) => d.trim()).filter(Boolean) },
          physicianId: b.medico,
          documentIds: b.docs,
          exampleKeys: b.examples,
          acknowledgeSimulation: ack,
          consentToShare: true,
        },
      });
      sessionStorage.removeItem(BOZZA_KEY);
      router.push(`/area-personale/secondo-parere/${r.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Errore");
      setBusy(false);
    }
  }

  const setStory = (patch: Partial<Racconto>) => setB((x) => ({ ...x, story: { ...x.story, ...patch } }));

  return (
    <div className="space-y-8" data-testid="richiesta-parere">
      <div>
        <Link href="/area-personale/secondo-parere" className="back-link">
          <ArrowLeft aria-hidden /> I miei pareri
        </Link>
        <h1 id="richiesta-titolo" className="area-title mt-4 scroll-mt-28">
          Chiedi un secondo parere
        </h1>
        <p className="area-lead">Ci vogliono circa dieci minuti. Inviare è gratis: paghi solo se uno specialista accetta, dopo averti detto entro quando risponde.</p>
      </div>
      {simulated ? <SimulationNotice /> : null}

      <ol className="grid grid-cols-5 gap-1.5" aria-label="Passi della richiesta">
        {PASSI.map((t, i) => (
          <li key={t} aria-current={i === step ? "step" : undefined} className="min-w-0">
            <span className={`block h-2 rounded-full ${i <= step ? "bg-teal" : "bg-mist"}`} />
            <span className={`mt-2 block truncate text-sm font-semibold ${i === step ? "text-ink" : "text-muted"}`}>
              <span className="sr-only">Passo {i + 1} di 5: </span>
              {t}
            </span>
          </li>
        ))}
      </ol>

      <section className="form-card" aria-live="polite">
        {step === 0 ? (
          <div data-testid="richiesta-passo-1">
            <h2 className="form-card-title">Di che cosa si tratta?</h2>
            <p className="form-card-text">Scegli la specialità. Se non lo sai, va benissimo: ci pensa un medico del nostro gruppo.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Specialità">
              {SPECIALITA.map((s) => {
                const on = b.spec === s.slug && !specUnknown;
                return (
                  <button
                    key={s.slug}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => {
                      setSpecUnknown(false);
                      setB((x) => ({ ...x, spec: s.slug, medico: scelto && scelto.specialtySlug !== s.slug ? null : x.medico }));
                    }}
                    className={`card flex min-h-[4.5rem] items-center gap-3 p-4 text-left ${on ? "border-teal ring-2 ring-teal/40" : ""}`}
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-teal-deep">
                      <SpecIcon slug={s.slug} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-lg font-bold">{s.nome}</span>
                      <span className="block text-[0.9375rem] text-muted">{s.ambito}</span>
                    </span>
                  </button>
                );
              })}
              <button
                type="button"
                role="radio"
                aria-checked={specUnknown}
                onClick={() => {
                  setSpecUnknown(true);
                  setB((x) => ({ ...x, spec: null, medico: null }));
                }}
                className={`card flex min-h-[4.5rem] items-center gap-3 p-4 text-left ${specUnknown ? "border-teal ring-2 ring-teal/40" : ""}`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-teal-deep">
                  <CircleHelp aria-hidden className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-lg font-bold">Non lo so</span>
                  <span className="block text-[0.9375rem] text-muted">Lo sceglie un medico del nostro gruppo</span>
                </span>
              </button>
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="space-y-6" data-testid="richiesta-passo-2">
            <div>
              <h2 className="form-card-title">Racconta il tuo caso</h2>
              <p className="form-card-text">Con parole tue, come lo diresti a un amico medico. Non servono termini tecnici: quelli sono nei documenti.</p>
            </div>
            <div>
              <label htmlFor="r-detto" className="field-label">
                Che cosa ti hanno detto? <span className="text-danger">*</span>
              </label>
              <p id="r-detto-aiuto" className="field-hint">La diagnosi o il dubbio, chi te l’ha detto e quando. Anche i sintomi, se ne hai.</p>
              <textarea id="r-detto" aria-describedby="r-detto-aiuto" className="field-input" rows={5} maxLength={RACCONTO_LIMITI.detto[1]} value={b.story.detto} onChange={(e) => setStory({ detto: e.target.value })} />
            </div>
            <div>
              <label htmlFor="r-proposto" className="field-label">
                Che cosa ti hanno proposto?
              </label>
              <p id="r-proposto-aiuto" className="field-hint">Un intervento, una cura, altri esami, oppure di aspettare. Se due medici ti hanno detto cose diverse, scrivilo.</p>
              <textarea id="r-proposto" aria-describedby="r-proposto-aiuto" className="field-input" rows={4} maxLength={RACCONTO_LIMITI.proposto[1]} value={b.story.proposto} onChange={(e) => setStory({ proposto: e.target.value })} />
            </div>
            <div>
              <label htmlFor="r-farmaci" className="field-label">
                Quali farmaci prendi?
              </label>
              <textarea id="r-farmaci" className="field-input" rows={2} maxLength={RACCONTO_LIMITI.farmaci[1]} value={b.story.farmaci} onChange={(e) => setStory({ farmaci: e.target.value })} placeholder="Nome e dose, se li sai. Anche integratori." />
            </div>
            <fieldset>
              <legend className="field-label">
                Le tue domande allo specialista <span className="text-danger">*</span>
              </legend>
              <p className="field-hint">Da una a tre, una per riga. Sono il cuore del parere: lo specialista risponde a queste.</p>
              <div className="mt-3 space-y-3">
                {b.story.domande.map((d, i) => (
                  <div key={i} className="flex gap-2">
                    <label htmlFor={`r-dom-${i}`} className="sr-only">
                      Domanda {i + 1}
                    </label>
                    <input id={`r-dom-${i}`} className="field-input" maxLength={RACCONTO_LIMITI.domanda[1]} value={d} onChange={(e) => setStory({ domande: b.story.domande.map((x, j) => (j === i ? e.target.value : x)) })} placeholder={(spec?.esempi[i] ?? DOMANDE_GUIDA[i]) || ""} />
                    {b.story.domande.length > 1 ? (
                      <button type="button" className="btn btn-secondary h-12 w-12 shrink-0 p-0" aria-label={`Togli la domanda ${i + 1}`} onClick={() => setStory({ domande: b.story.domande.filter((_, j) => j !== i) })}>
                        <Trash2 aria-hidden className="h-5 w-5" />
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
              {b.story.domande.length < RACCONTO_LIMITI.domandeMax ? (
                <button type="button" className="btn btn-secondary btn-sm mt-3" onClick={() => setStory({ domande: [...b.story.domande, ""] })}>
                  <Plus aria-hidden className="h-4 w-4" /> Aggiungi una domanda
                </button>
              ) : null}
            </fieldset>
            {simulated ? <p className="field-hint">È una prova: scrivi un caso inventato, mai dati veri tuoi o di altre persone.</p> : null}
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-6" data-testid="richiesta-passo-3">
            <div>
              <h2 className="form-card-title">Aggiungi i documenti</h2>
              <p className="form-card-text">Referti, lettere, esami: tutti quelli che riguardano la domanda. {spec ? `Per ${spec.nome.toLowerCase()} di solito servono: ${spec.documenti.slice(0, 3).join(", ").toLowerCase()}.` : ""}</p>
            </div>
            <fieldset>
              <legend className="area-h3">Dal tuo archivio</legend>
              {docs && docs.length === 0 ? (
                <p className="mt-2 text-[1.0625rem] text-muted">
                  Nessun referto pronto. <Link href="/area-personale/nuovo" className="link font-semibold">Aggiungine uno</Link> e torna qui: la bozza resta salvata.
                </p>
              ) : null}
              <div className="mt-3 grid gap-2">
                {(docs ?? []).map((d) => (
                  <label key={d.id} className="field-check card p-3">
                    <input type="checkbox" checked={b.docs.includes(d.id)} onChange={(e) => setB((x) => ({ ...x, docs: e.target.checked ? [...x.docs, d.id] : x.docs.filter((y) => y !== d.id) }))} />
                    <span className="flex items-center gap-2">
                      <FileText aria-hidden className="h-5 w-5 shrink-0 text-teal" /> {d.title}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            {simulated ? (
              <fieldset>
                <legend className="area-h3">Documenti di esempio, per la prova</legend>
                <p className="field-hint">Inventati: servono a vedere come lo specialista riceve una richiesta completa.</p>
                <div className="mt-3 grid gap-2">
                  {esempi.map((e) => (
                    <label key={e.key} className="field-check card p-3">
                      <input type="checkbox" checked={b.examples.includes(e.key)} onChange={(ev) => setB((x) => ({ ...x, examples: ev.target.checked ? [...x.examples, e.key] : x.examples.filter((y) => y !== e.key) }))} />
                      <span>
                        <span className="block font-semibold">{e.title}</span>
                        <span className="block text-[0.9375rem] text-muted">{e.summary}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}
            <p className="flex items-start gap-2 text-[0.9375rem] text-muted">
              <Lock aria-hidden className="mt-0.5 h-4 w-4 shrink-0" /> I documenti restano cifrati e li vede solo chi lavora al tuo caso.
            </p>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-5" data-testid="richiesta-passo-4">
            <div>
              <h2 className="form-card-title">Chi ti risponde?</h2>
              <p className="form-card-text">Scegli uno specialista, oppure lascia scegliere a noi. Il prezzo è tutto compreso: onorario dello specialista più la quota di servizio.</p>
            </div>
            <div className="grid gap-3" role="radiogroup" aria-label="Specialista">
              {triage ? (
                <button type="button" role="radio" aria-checked={b.medico === null} onClick={() => setB((x) => ({ ...x, medico: null }))} className={`card flex items-center gap-4 p-4 text-left ${b.medico === null ? "border-teal ring-2 ring-teal/40" : ""}`} data-testid="richiesta-scegliete-voi">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-mist text-teal-deep">
                    <Users aria-hidden className="h-7 w-7" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-bold">Scegliete voi</span>
                    <span className="block text-[0.9375rem] text-muted">Un medico del nostro gruppo legge la richiesta e la affida allo specialista più adatto. Prima di pagare vedi a chi è andata. Totale {forchettaLabel()}.</span>
                  </span>
                </button>
              ) : null}
              {disponibili.map((p) => (
                <button key={p.id} type="button" role="radio" aria-checked={b.medico === p.id} onClick={() => setB((x) => ({ ...x, medico: p.id, spec: p.specialtySlug ?? x.spec }))} className={`card sp-scope flex items-center gap-4 p-4 text-left ${b.medico === p.id ? "border-teal ring-2 ring-teal/40" : ""}`}>
                  <Avatar p={p} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-bold">{p.displayName}</span>
                    <span className="block text-[0.9375rem] text-muted">
                      {p.specialty}
                      {p.city ? ` · ${p.city}` : ""} · entro {p.responseDays} giorni lavorativi
                    </span>
                    {p.isExample ? <span className="mt-1 block text-sm font-semibold text-warn">{ESEMPIO_LABEL}</span> : null}
                  </span>
                  <span className="tabular shrink-0 text-lg font-bold">{euro(p.totalCents)}</span>
                </button>
              ))}
              {medici && !disponibili.length && !triage ? <p className="text-[1.0625rem] text-muted">Al momento nessuno specialista accetta richieste in questa specialità. Riprova tra qualche giorno.</p> : null}
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-6" data-testid="richiesta-passo-5">
            <div>
              <h2 className="form-card-title">Controlla e invia</h2>
              <p className="form-card-text">Inviare è gratis. Lo specialista legge e ti dice entro quando risponde (al massimo {GIORNI_MAX} giorni lavorativi): solo allora paghi.</p>
            </div>
            <div className="grid gap-3 text-[1.0625rem]" role="list">
              <Riga label="Specialità" value={spec?.nome ?? "La sceglie un medico del nostro gruppo"} onEdit={() => go(0)} />
              <Riga label="Le tue domande" value={b.story.domande.filter((d) => d.trim()).join(" · ")} onEdit={() => go(1)} />
              <Riga label="Documenti" value={`${nDocs} ${nDocs === 1 ? "documento" : "documenti"}`} onEdit={() => go(2)} />
              <Riga label="Specialista" value={scelto ? `${scelto.displayName}: ${euro(scelto.totalCents)} (${vociLabel(scelto.feeCents)})` : `Scegliete voi: totale ${forchettaLabel()}, lo vedi prima di pagare`} onEdit={() => go(3)} />
            </div>
            <div>
              <label className="field-check">
                <input type="checkbox" checked={share} onChange={(e) => setShare(e.target.checked)} data-testid="richiesta-consenso" />
                <span>Acconsento a condividere il mio racconto e questi documenti con lo specialista{scelto ? "" : " e con il medico che smista la richiesta"}, solo per rispondere a questa richiesta.</span>
              </label>
              {simulated ? (
                <label className="field-check">
                  <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} data-testid="richiesta-simulazione" />
                  <span>Ho capito che è una prova: nessun medico reale legge la richiesta, nessun addebito parte e la risposta non ha valore clinico.</span>
                </label>
              ) : null}
            </div>
          </div>
        ) : null}

        {error ? (
          <p role="alert" className="field-error mt-5">
            {error}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap-reverse items-center justify-between gap-3 border-t border-line pt-5">
          {step > 0 ? (
            <button type="button" className="btn btn-secondary max-sm:w-full" onClick={() => go(step - 1)}>
              <ArrowLeft aria-hidden className="h-5 w-5" /> Indietro
            </button>
          ) : (
            <span />
          )}
          {step < 4 ? (
            <button type="button" className="btn btn-primary btn-lg max-sm:w-full" disabled={!canNext} onClick={() => go(step + 1)} data-testid="richiesta-avanti">
              Avanti <ArrowRight aria-hidden className="h-5 w-5" />
            </button>
          ) : (
            <button type="button" className="btn btn-primary btn-lg max-sm:w-full" disabled={!canNext || busy} onClick={invia} data-testid="richiesta-invia">
              {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : <Send aria-hidden className="h-5 w-5" />} Invia la richiesta, gratis
            </button>
          )}
        </div>
        {!canNext && step === 1 ? <p className="field-hint mt-3">Per andare avanti: racconta che cosa ti hanno detto (almeno 10 caratteri) e scrivi almeno una domanda.</p> : null}
        {!canNext && step === 2 ? <p className="field-hint mt-3">Per andare avanti: scegli almeno un documento.</p> : null}
      </section>
      <p className="flex items-center gap-2 text-[0.9375rem] text-muted">
        <Check aria-hidden className="h-4 w-4" /> La bozza resta su questo dispositivo finché non la invii.
      </p>
    </div>
  );
}

function Riga({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div role="listitem" className="flex items-start justify-between gap-4 border-b border-line pb-3">
      <div className="min-w-0">
        <p className="font-bold">{label}</p>
        <p className="mt-1 text-ink-soft">{value}</p>
      </div>
      <button type="button" className="link inline-flex min-h-11 min-w-11 shrink-0 items-center px-2 font-semibold" onClick={onEdit}>
        Modifica
      </button>
    </div>
  );
}

/** Il ponte dalla pagina pubblica: ricorda la scelta (specialista o specialità) e porta al modulo, anche dopo l'accesso. */
export function PonteRichiesta() {
  const router = useRouter();
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const scelta = { medico: q.get("medico"), specialita: q.get("specialita") };
    try {
      sessionStorage.setItem(SCELTA_KEY, JSON.stringify(scelta));
    } catch {
      /* niente */
    }
    const qs = new URLSearchParams(Object.entries(scelta).filter(([, v]) => v) as [string, string][]).toString();
    router.replace(`/area-personale/secondo-parere/nuovo${qs ? `?${qs}` : ""}`);
  }, [router]);
  return (
    <div className="tm-wrap py-24 text-center" aria-busy="true">
      <Loader2 aria-hidden className="mx-auto h-8 w-8 animate-spin text-teal" />
      <h1 className="mt-4 text-lg font-bold">Apro il modulo della richiesta…</h1>
      <p className="mt-2">
        <Link href="/area-personale/secondo-parere/nuovo" className="link font-semibold">
          Se non si apre, tocca qui
        </Link>
      </p>
    </div>
  );
}
