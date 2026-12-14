"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarPlus, Check, Copy, Dumbbell, Footprints, Minus, Plus, Printer, RotateCcw, Trash2 } from "lucide-react";
import { lunediIso, num, oggiIso, useLocale, useOggi } from "@/components/strumenti-salute/memoria";
import { salvaFile } from "@/components/diari/file";
import { MOVIMENTO_OBIETTIVO } from "@/content/benessere";
import { FASCIA_LIVELLO, LIVELLI, type LivelloId } from "@/content/movimento";
import { ATTIVITA, INTENSITA_NOME, fatica, getAttivita, minutiEquivalenti, type Attivita } from "@/domain/movimento/attivita";
import { GIORNI_NOME, buildMovimentoIcs } from "@/domain/movimento/promemoria";
import { CHIAVE_RISULTATI_MOVIMENTO, leggiRisultati } from "@/domain/sonno/autovalutazione";

/**
 * Gli strumenti della sezione movimento (12/12/2026, «sezione più debole», 20 punti). Tutto nel browser: niente
 * account, niente dati a noi. Quello che si ricorda (la settimana, i passi, le ore seduti, il percorso) resta su questo
 * dispositivo. Il sito conta e somma, non giudica e non prescrive allenamenti.
 */


const GRUPPI: { id: Attivita["gruppo"]; nome: string }[] = [
  { id: "cammino", nome: "Camminare" },
  { id: "sport", nome: "Sport" },
  { id: "casa", nome: "Casa e giardino" },
  { id: "forza", nome: "Forza ed equilibrio" },
];

/** Giorno della settimana, 0 = lunedì. */
const giornoSett = (d: Date) => (d.getDay() + 6) % 7;

// ---------------------------------------------------------------------------------------------------------------------
// La settimana: che cosa conta (punto 14), minuti, forza, passi (punto 10), riepilogo della domenica (punto 15)
// ---------------------------------------------------------------------------------------------------------------------

interface VoceSett {
  g: number;
  att: string;
  min: number;
}
interface Sett {
  voci: VoceSett[];
  passi: Record<string, number>;
}
const SETT_VUOTA: Sett = { voci: [], passi: {} };

export function riepilogoSett(s: Sett) {
  let equivalenti = 0;
  let intensi = 0;
  let leggeri = 0;
  const giorniAttivi = new Set<number>();
  const forza = new Set<number>();
  const equilibrio = new Set<number>();
  for (const v of s.voci) {
    const a = getAttivita(v.att);
    if (!a) continue;
    equivalenti += minutiEquivalenti(a.intensita, v.min);
    if (a.intensita === "intensa") intensi += v.min;
    if (a.intensita === "leggera") leggeri += v.min;
    giorniAttivi.add(v.g);
    if (a.forza) forza.add(v.g);
    if (a.equilibrio) equilibrio.add(v.g);
  }
  const passi = Object.values(s.passi).filter((n) => n > 0);
  return {
    equivalenti,
    intensi,
    leggeri,
    giorniAttivi: giorniAttivi.size,
    forza: forza.size,
    equilibrio: equilibrio.size,
    passiMedia: passi.length ? Math.round(passi.reduce((a, b) => a + b, 0) / passi.length) : null,
    giorniPassi: passi.length,
  };
}

export function SettimanaMovimento() {
  const oggi = useOggi();
  const lun = oggi ? lunediIso(oggi) : null;
  const lunPrima = oggi ? lunediIso(new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate() - 7)) : null;
  const [s, setS] = useLocale<Sett>(lun ? `cp-movimento-sett-${lun}` : null, SETT_VUOTA);
  const [prima] = useLocale<Sett>(lunPrima ? `cp-movimento-sett-${lunPrima}` : null, SETT_VUOTA);
  const [gruppo, setGruppo] = useState<Attivita["gruppo"]>("cammino");
  const [att, setAtt] = useState("cammino-svelto");
  const [min, setMin] = useState("20");
  const [passiOggi, setPassiOggi] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const g = oggi ? giornoSett(oggi) : 0;
  const r = riepilogoSett(s);
  const rp = riepilogoSett(prima);
  const pct = Math.min(100, Math.round((r.equivalenti / MOVIMENTO_OBIETTIVO) * 100));
  const scelta = getAttivita(att)!;
  const domenica = g === 6;

  function aggiungi() {
    const n = Math.round(num(min));
    if (!Number.isFinite(n) || n <= 0 || n > 600) return setMsg("Scrivi i minuti, da 1 a 600.");
    setS({ ...s, voci: [...s.voci, { g, att, min: n }] });
    const eq = minutiEquivalenti(scelta.intensita, n);
    setMsg(eq ? `Aggiunti ${n} minuti di ${scelta.nome.toLowerCase()}: contano ${eq} nella settimana.` : `Aggiunti ${n} minuti leggeri: non entrano nei 150, ma tolgono tempo seduto.`);
  }
  function salvaPassi() {
    const n = Math.round(num(passiOggi));
    if (!Number.isFinite(n) || n < 0 || n > 100_000) return setMsg("Scrivi i passi di oggi come li legge il telefono.");
    setS({ ...s, passi: { ...s.passi, [String(g)]: n } });
    setPassiOggi("");
    setMsg(`Salvati ${n.toLocaleString("it-IT")} passi per oggi.`);
  }

  return (
    <div className="ss-box mo-sett" data-testid="settimana-movimento">
      <div className="ss-tot" aria-live="polite">
        <p>
          <b data-testid="minuti-settimana">{r.equivalenti}</b> di {MOVIMENTO_OBIETTIVO} minuti questa settimana
          {r.intensi ? ` (di cui ${r.intensi} intensi, che contano doppio)` : ""}
        </p>
        <span className="ss-bar" aria-hidden="true">
          <i style={{ width: `${pct}%` }} />
        </span>
        <ul className="mo-sett-num">
          <li>
            <b>{r.giorniAttivi}</b> {r.giorniAttivi === 1 ? "giorno attivo" : "giorni attivi"}
          </li>
          <li>
            <Dumbbell aria-hidden /> <b>{r.forza}</b> di 2 giorni di forza
          </li>
          <li>
            <b>{r.equilibrio}</b> {r.equilibrio === 1 ? "giorno di equilibrio" : "giorni di equilibrio"}
          </li>
          <li>
            <Footprints aria-hidden /> {r.passiMedia !== null ? <><b>{r.passiMedia.toLocaleString("it-IT")}</b> passi in media</> : "passi non segnati"}
          </li>
        </ul>
      </div>

      <fieldset className="ss-gr">
        <legend>Che cosa hai fatto?</legend>
        <div className="st-scelte st-scelte-pic mo-gruppi" role="group" aria-label="Tipo di attività">
          {GRUPPI.map((x) => (
            <button key={x.id} type="button" className="st-chip st-chip-pic" aria-pressed={gruppo === x.id} onClick={() => setGruppo(x.id)}>
              {x.nome}
            </button>
          ))}
        </div>
        <ul className="mo-att" role="list">
          {ATTIVITA.filter((a) => a.gruppo === gruppo).map((a) => (
            <li key={a.id}>
              <button type="button" className="mo-att-b" aria-pressed={att === a.id} onClick={() => setAtt(a.id)} data-testid={`att-${a.id}`}>
                <span className="mo-att-t">{a.nome}</span>
                <span className="mo-att-d">{a.esempio}</span>
                <span className="mo-int" data-int={a.intensita}>
                  {INTENSITA_NOME[a.intensita]}
                  {a.intensita === "intensa" ? " · vale doppio" : a.intensita === "leggera" ? " · fuori dai 150" : ""}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </fieldset>

      <div className="ss-form">
        <label>
          Quanti minuti?
          <input inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value)} data-testid="minuti" />
        </label>
        <div className="st-scelte st-scelte-pic" role="group" aria-label="Minuti veloci">
          {["10", "20", "30", "45"].map((m) => (
            <button key={m} type="button" className="st-chip st-chip-pic" aria-pressed={min === m} onClick={() => setMin(m)}>
              {m}
            </button>
          ))}
        </div>
        <button type="button" className="ss-btn" onClick={aggiungi} data-testid="aggiungi-attivita">
          <Plus aria-hidden /> Aggiungi: {scelta.nome.toLowerCase()}
        </button>
      </div>

      <div className="ss-form" id="passi">
        <label>
          I passi di oggi, dal telefono
          <input inputMode="numeric" value={passiOggi} onChange={(e) => setPassiOggi(e.target.value)} placeholder={s.passi[String(g)] ? String(s.passi[String(g)]) : "per esempio 5200"} data-testid="passi" />
        </label>
        <button type="button" className="ss-btn ss-btn-line" onClick={salvaPassi} data-testid="salva-passi">
          <Footprints aria-hidden /> Salva i passi
        </button>
      </div>
      {msg ? (
        <p className="ss-nota mo-msg" role="status">
          {msg}
        </p>
      ) : null}

      {s.voci.length ? (
        <ul className="mo-voci" aria-label="Le attività di questa settimana">
          {s.voci.map((v, i) => {
            const a = getAttivita(v.att);
            return (
              <li key={i}>
                <span className="mo-voci-g">{GIORNI_NOME[v.g]}</span>
                <span className="mo-voci-t">
                  {a?.nome ?? v.att} · {v.min} min
                </span>
                <button type="button" className="ss-link" aria-label={`Togli ${a?.nome ?? v.att}, ${v.min} minuti`} onClick={() => setS({ ...s, voci: s.voci.filter((_, j) => j !== i) })}>
                  <Trash2 aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      <div className={`mo-riep${domenica ? " is-domenica" : ""}`} data-testid="riepilogo-settimana">
        <p className="ht-kicker">{domenica ? "È domenica: la tua settimana" : "Il riepilogo della settimana"}</p>
        <p className="mo-riep-t">
          {r.equivalenti >= MOVIMENTO_OBIETTIVO
            ? `${r.equivalenti} minuti: hai raggiunto i ${MOVIMENTO_OBIETTIVO} della settimana.`
            : r.equivalenti
              ? `${r.equivalenti} minuti finora: ne mancano ${MOVIMENTO_OBIETTIVO - r.equivalenti} ai ${MOVIMENTO_OBIETTIVO}.`
              : "Ancora nessun minuto segnato questa settimana."}
          {r.forza < 2 ? ` Forza: ${r.forza} ${r.forza === 1 ? "giorno" : "giorni"} su 2.` : " Due giorni di forza fatti."}
        </p>
        {rp.equivalenti || rp.giorniPassi ? (
          <p className="ss-nota">
            La settimana scorsa: {rp.equivalenti} minuti, {rp.forza} {rp.forza === 1 ? "giorno" : "giorni"} di forza
            {rp.passiMedia !== null ? `, ${rp.passiMedia.toLocaleString("it-IT")} passi in media` : ""}.
          </p>
        ) : null}
        <p className="ss-nota">
          Vuoi tenerne traccia per il medico? Il{" "}
          <Link prefetch={false} href="/area-personale/diari/movimento" className="link">
            diario del movimento
          </Link>{" "}
          conserva le settimane e prepara il foglio.
        </p>
      </div>

      <div className="ss-foot">
        <button type="button" className="ss-link" onClick={() => { setS(SETT_VUOTA); setMsg(null); }}>
          <RotateCcw aria-hidden /> Azzera la settimana
        </button>
        <p>Il conto riparte ogni lunedì e resta solo su questo telefono. Un minuto intenso vale due moderati; le attività leggere non entrano nei 150 ma tolgono tempo seduto.</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Test del parlare e scala della fatica (punto 8)
// ---------------------------------------------------------------------------------------------------------------------

const PARLARE = [
  { id: "canto", t: "Riesco anche a cantare", r: "Leggera", d: "Va bene per scaldarti e per stare meno seduto. Per i 150 minuti allunga un po' il passo, finché cantare diventa difficile." },
  { id: "frasi", t: "Parlo in frasi intere, ma non canto", r: "Moderata", d: "È il passo giusto per i 150 minuti della settimana. Ogni minuto conta uno." },
  { id: "parole", t: "Dico solo poche parole alla volta", r: "Intensa", d: "Ogni minuto conta due. Se parti da poco movimento o hai una malattia del cuore, chiedi al medico prima di restare a lungo a questa intensità." },
] as const;

export function TestDelParlare() {
  const [scelta, setScelta] = useState<string | null>(null);
  const [n, setN] = useState(5);
  const p = PARLARE.find((x) => x.id === scelta);
  const f = fatica(n);
  return (
    <div className="ss-due mo-int-box" data-testid="test-parlare">
      <div className="ss-box">
        <p className="ss-k">Mentre ti muovi, prova a dire una frase. Come va?</p>
        <div className="mo-parlare" role="group" aria-label="Test del parlare">
          {PARLARE.map((x) => (
            <button key={x.id} type="button" className="mo-att-b" aria-pressed={scelta === x.id} onClick={() => setScelta(x.id)} data-testid={`parlare-${x.id}`}>
              <span className="mo-att-t">{x.t}</span>
            </button>
          ))}
        </div>
        {p ? (
          <div className="ss-ris" aria-live="polite">
            <p>
              <b>Intensità {p.r.toLowerCase()}.</b> {p.d}
            </p>
          </div>
        ) : null}
      </div>
      <div className="ss-box">
        <label className="ss-k" htmlFor="mo-fatica">
          Quanta fatica senti, da 0 a 10?
        </label>
        <div className="mo-fatica">
          <button type="button" className="mo-pm" aria-label="Meno fatica" onClick={() => setN(Math.max(0, n - 1))}>
            <Minus aria-hidden />
          </button>
          <input id="mo-fatica" type="range" min={0} max={10} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} aria-valuetext={`${n} su 10: ${f.parole}`} data-testid="fatica" />
          <button type="button" className="mo-pm" aria-label="Più fatica" onClick={() => setN(Math.min(10, n + 1))}>
            <Plus aria-hidden />
          </button>
        </div>
        <p className="mo-fatica-n" aria-live="polite" data-int={f.intensita}>
          <b>{n}</b> <span>{f.parole}</span>
        </p>
        <p className="ss-nota">Con farmaci che rallentano il battito, questa scala è più affidabile dell’orologio. Se il medico ti ha dato un numero da non superare, vale il suo.</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Quanto stai seduto (punto 3)
// ---------------------------------------------------------------------------------------------------------------------

const MOMENTI_SEDUTO = [
  { id: "lavoro", t: "Lavoro o studio", idea: "Alzati ogni 30–60 minuti, telefonate in piedi, le scale per un piano." },
  { id: "tragitti", t: "Auto, treno, autobus", idea: "Scendi una fermata prima o parcheggia più lontano: dieci minuti a piedi." },
  { id: "pasti", t: "A tavola", idea: "Dopo pranzo o dopo cena, dieci minuti di passeggiata aiutano anche la glicemia." },
  { id: "tv", t: "Televisione e divano", idea: "Alzati tra un episodio e l'altro, o fai la marcia sul posto durante la pubblicità." },
  { id: "schermi", t: "Computer e telefono a casa", idea: "Usa il telefono in piedi, o camminando per casa." },
] as const;
type Seduto = Record<(typeof MOMENTI_SEDUTO)[number]["id"], number>;
const SEDUTO_ZERO: Seduto = { lavoro: 0, tragitti: 0, pasti: 0, tv: 0, schermi: 0 };

export function QuantoSeduto() {
  const [h, setH] = useLocale<Seduto>("cp-movimento-seduto", SEDUTO_ZERO);
  const tot = Object.values(h).reduce((a, b) => a + b, 0);
  const top = [...MOMENTI_SEDUTO].sort((a, b) => h[b.id] - h[a.id]).filter((m) => h[m.id] > 0).slice(0, 2);
  const cambia = (id: keyof Seduto, d: number) => setH({ ...h, [id]: Math.max(0, Math.min(16, h[id] + d)) });
  const fmt = (n: number) => String(n).replace(".", ",");
  return (
    <div className="ss-box" data-testid="quanto-seduto">
      <p className="ss-k">In un giorno normale, quante ore stai seduto?</p>
      <ul className="ss-cibi">
        {MOMENTI_SEDUTO.map((m) => (
          <li key={m.id} className={h[m.id] ? "is-on" : ""}>
            <span className="ss-cibo">
              <b>{m.t}</b>
              <small>mezz’ora alla volta</small>
            </span>
            <span className="ss-pm">
              <button type="button" aria-label={`Meno: ${m.t}`} disabled={!h[m.id]} onClick={() => cambia(m.id, -0.5)}>
                <Minus aria-hidden />
              </button>
              <output aria-live="polite" data-testid={`seduto-${m.id}`}>
                {fmt(h[m.id])}
              </output>
              <button type="button" aria-label={`Più: ${m.t}`} onClick={() => cambia(m.id, 0.5)} data-testid={`seduto-piu-${m.id}`}>
                <Plus aria-hidden />
              </button>
            </span>
          </li>
        ))}
      </ul>
      <div className="ss-ris" aria-live="polite" data-testid="seduto-totale">
        <p>
          <b>{fmt(tot)} ore</b> seduto in un giorno{tot ? `, cioè ${Math.round((tot / 16) * 100)}% delle ore da sveglio (su 16).` : "."}
        </p>
        {top.length ? (
          <>
            <p>Da dove cominciare a togliere un po’ di sedia:</p>
            <ul className="mo-idee">
              {top.map((m) => (
                <li key={m.id}>
                  <b>{m.t}:</b> {m.idea}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>Usa i pulsanti + per segnare le ore: il sito ti propone dove intervenire.</p>
        )}
      </div>
      <p className="ss-nota">Non c’è un numero di ore «giusto»: le linee guida dicono di ridurre e spezzare il tempo seduti. Le ore restano solo su questo telefono.</p>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Il percorso di otto settimane (punto 4): tre livelli, spunte, ripresa se salti
// ---------------------------------------------------------------------------------------------------------------------

interface StatoPercorso {
  livello: LivelloId | null;
  sett: number;
  fatti: Record<string, number[]>;
  ripetute: number;
  inizio: string | null;
}
const PERCORSO_VUOTO: StatoPercorso = { livello: null, sett: 0, fatti: {}, ripetute: 0, inizio: null };

export function PercorsoOtto() {
  const [p, setP] = useLocale<StatoPercorso>("cp-movimento-percorso", PERCORSO_VUOTO);
  const oggi = useOggi();
  const [consigliato, setConsigliato] = useState<LivelloId | null>(null);
  useEffect(() => {
    // Il livello proposto dall'autovalutazione «Da dove parti», se fatta su questo telefono.
    const t = setTimeout(() => {
      const r = leggiRisultati(CHIAVE_RISULTATI_MOVIMENTO).find((x) => x.slug === "autovalutazione-da-dove-parti");
      setConsigliato(r ? (FASCIA_LIVELLO[r.fascia] ?? null) : null);
    }, 0);
    return () => clearTimeout(t);
  }, []);
  const liv = LIVELLI.find((l) => l.id === p.livello) ?? null;
  const chiave = `${p.livello}-${p.sett}`;
  const fatti = p.fatti[chiave] ?? [];
  const sett = liv?.settimane[p.sett];
  const finito = liv && p.sett >= liv.settimane.length;
  const scegli = (id: LivelloId) => setP({ ...PERCORSO_VUOTO, fatti: p.fatti, livello: id, inizio: oggi ? oggiIso(oggi) : null });
  const toggle = (i: number) => setP({ ...p, fatti: { ...p.fatti, [chiave]: fatti.includes(i) ? fatti.filter((x) => x !== i) : [...fatti, i] } });

  return (
    <div className="ss-box mo-perc" data-testid="percorso-otto" data-livello={p.livello ?? ""} data-settimana={p.sett + 1}>
      <p className="ss-k">{liv ? `Livello «${liv.nome}»` : "Scegli il livello"}</p>
      <div className="mo-livelli" role="group" aria-label="Livello del percorso">
        {LIVELLI.map((l) => (
          <button key={l.id} type="button" className="mo-att-b" aria-pressed={p.livello === l.id} onClick={() => scegli(l.id)} data-testid={`livello-${l.id}`}>
            <span className="mo-att-t">
              {l.nome}
              {consigliato === l.id ? <span className="mo-consigliato">consigliato dal tuo test</span> : null}
            </span>
            <span className="mo-att-d">{l.per}</span>
          </button>
        ))}
      </div>
      {!consigliato && !liv ? (
        <p className="ss-nota">
          Non sai quale? <Link prefetch={false} href="/prenditi-cura-di-te/movimento/autovalutazione-da-dove-parti" className="link">Fai l’autovalutazione in due minuti</Link>: il livello te lo propone il sito.
        </p>
      ) : null}

      {liv && sett ? (
        <div className="mo-oggi" data-testid="settimana-corrente">
          <p className="ht-kicker">
            Settimana {p.sett + 1} di 8{p.ripetute ? ` · ripetuta ${p.ripetute} ${p.ripetute === 1 ? "volta" : "volte"} in tutto` : ""}
          </p>
          <p className="st-perc-t">{sett.t}</p>
          <p className="st-perc-s">{sett.perche}</p>
          <ul className="mo-sedute">
            {sett.sedute.map((x, i) => (
              <li key={i}>
                <button type="button" className="mo-seduta" aria-pressed={fatti.includes(i)} onClick={() => toggle(i)} data-testid={`seduta-${i}`}>
                  <span className="mo-seduta-c" aria-hidden="true">
                    {fatti.includes(i) ? <Check /> : i + 1}
                  </span>
                  <span>{x}</span>
                </button>
              </li>
            ))}
          </ul>
          {sett.href ? (
            <Link prefetch={false} href={sett.href} className="ss-link">
              Come si fa
            </Link>
          ) : null}
          <div className="st-azioni st-azioni-sx">
            {fatti.length >= 2 ? (
              <button type="button" className="ss-btn" onClick={() => setP({ ...p, sett: p.sett + 1 })} data-testid="settimana-avanti">
                <Check aria-hidden /> Settimana fatta: avanti
              </button>
            ) : (
              <button type="button" className="ss-btn ss-btn-line" onClick={() => setP({ ...p, fatti: { ...p.fatti, [chiave]: [] }, ripetute: p.ripetute + 1 })} data-testid="settimana-ripeti">
                <RotateCcw aria-hidden /> È andata storta: la ripeto
              </button>
            )}
          </div>
          <p className="ss-nota">{fatti.length >= 2 ? "Almeno due sedute su tre: puoi passare alla settimana dopo." : "Con almeno due sedute su tre passi alla settimana dopo. Se la settimana salta, la ripeti: il passo resta della misura giusta."}</p>
        </div>
      ) : null}

      {finito ? (
        <div className="mo-oggi" data-testid="percorso-finito">
          <p className="st-perc-t">Otto settimane fatte.</p>
          <p className="st-perc-s">
            Arrivo del livello: {liv!.arrivo} Scegli le due sedute che ti sono piaciute di più e tienile. Poi scarica il{" "}
            <Link prefetch={false} href="/area-personale/diari/movimento" className="link">
              foglio per il medico
            </Link>
            {liv!.id !== "consolidare" ? " e, se ti senti pronto, prova il livello successivo." : "."}
          </p>
        </div>
      ) : null}

      {liv ? (
        <ol className="mo-mappa" aria-label="Le otto settimane">
          {liv.settimane.map((x, i) => {
            const n = (p.fatti[`${p.livello}-${i}`] ?? []).length;
            const stato = i < p.sett ? "fatta" : i === p.sett ? "oggi" : "dopo";
            return (
              <li key={i} data-stato={stato}>
                <span className="mo-mappa-n">{stato === "fatta" ? <Check aria-hidden /> : i + 1}</span>
                <span className="mo-mappa-t">{x.t}</span>
                {stato !== "dopo" ? <span className="mo-mappa-s">{n} di 3</span> : null}
              </li>
            );
          })}
        </ol>
      ) : null}
      {liv ? (
        <button type="button" className="ss-link" onClick={() => setP(PERCORSO_VUOTO)}>
          <RotateCcw aria-hidden /> Ricomincia da capo
        </button>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Promemoria nel calendario e riepilogo della domenica (punto 15)
// ---------------------------------------------------------------------------------------------------------------------

const ORE = ["07:30", "12:30", "18:00", "19:30"];

export function PromemoriaMovimento() {
  const [giorni, setGiorni] = useState<number[]>([0, 2, 4]);
  const [ora, setOra] = useState("18:00");
  const [settimane, setSettimane] = useState(8);
  const [riepilogo, setRiepilogo] = useState(true);
  const [fatto, setFatto] = useState<null | "ok" | "no">(null);
  const adesso = useOggi();
  async function aggiungi() {
    if (!adesso) return;
    try {
      const ics = buildMovimentoIcs({ giorni, ora, settimane, dal: oggiIso(adesso), riepilogo });
      await salvaFile("promemoria-movimento-cura-privata.ics", new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      setFatto("ok");
    } catch {
      setFatto("no");
    }
  }
  return (
    <div className="ss-box st-prom" data-testid="promemoria-movimento">
      <p className="ss-k">
        <CalendarPlus aria-hidden /> In quali giorni?
      </p>
      <div className="mo-giorni" role="group" aria-label="Giorni del promemoria">
        {GIORNI_NOME.map((n, i) => {
          const sel = giorni.includes(i);
          return (
            <button key={n} type="button" className="st-chip" aria-pressed={sel} onClick={() => { setGiorni(sel ? giorni.filter((x) => x !== i) : [...giorni, i]); setFatto(null); }}>
              {n}
            </button>
          );
        })}
      </div>
      <p className="ss-k">A che ora?</p>
      <div className="st-scelte st-scelte-pic" role="group" aria-label="Ora del promemoria">
        {ORE.map((o) => (
          <button key={o} type="button" className="st-chip st-chip-pic" aria-pressed={o === ora} onClick={() => { setOra(o); setFatto(null); }}>
            {o}
          </button>
        ))}
      </div>
      <div className="st-scelte st-scelte-pic" role="group" aria-label="Per quante settimane">
        {[4, 8, 12].map((g) => (
          <button key={g} type="button" className="st-chip st-chip-pic" aria-pressed={g === settimane} onClick={() => { setSettimane(g); setFatto(null); }}>
            {g} settimane
          </button>
        ))}
      </div>
      <label className="st-toggle">
        <input type="checkbox" checked={riepilogo} onChange={(e) => { setRiepilogo(e.target.checked); setFatto(null); }} />
        Anche il riepilogo della domenica sera, alle 19
      </label>
      <button type="button" className="ss-btn" onClick={aggiungi} disabled={!adesso || (!giorni.length && !riepilogo)} data-testid="promemoria-movimento-via">
        <CalendarPlus aria-hidden /> Aggiungi al calendario del telefono
      </button>
      <p className="ss-nota" aria-live="polite">
        {fatto === "ok"
          ? "Fatto: apri il file e conferma nel calendario. Il promemoria dice solo «il tuo movimento di oggi»."
          : fatto === "no"
            ? "Questo browser non ha preparato il file. Puoi mettere il promemoria a mano nel calendario."
            : "Si crea un file per il calendario del telefono. Non ti scriviamo noi: niente email, niente notifiche dal sito."}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Il foglio «Prima di cominciare» (punto 16)
// ---------------------------------------------------------------------------------------------------------------------

const SITUAZIONI = [
  { id: "cuore", t: "Una malattia del cuore, o un infarto, uno stent, un intervento", d: "A che intensità posso muovermi? Mi serve un test da sforzo o la riabilitazione cardiologica?" },
  { id: "pressione", t: "Pressione alta", d: "Con la mia pressione posso fare esercizi con i pesi o attività intensa? Quando misurarla rispetto all'attività?" },
  { id: "diabete", t: "Diabete con insulina o compresse", d: "Rischio l'ipoglicemia quando mi muovo? Devo misurare la glicemia prima e dopo? Che cosa porto con me?" },
  { id: "polmoni", t: "Asma o una malattia dei polmoni", d: "Come uso i farmaci al bisogno prima dell'attività? Quali segnali mi devono far fermare?" },
  { id: "reni", t: "Una malattia dei reni", d: "Ci sono attività o sforzi da evitare? Quanto bere?" },
  { id: "articolazioni", t: "Dolore a schiena, ginocchio, anca o spalla", d: "Quali esercizi posso fare e quali evitare? Mi serve un fisioterapista?" },
  { id: "ossa", t: "Osteoporosi o una frattura recente", d: "Quali movimenti evitare per la schiena? Posso fare esercizi con il carico?" },
  { id: "cadute", t: "Sono caduto o mi sento instabile", d: "Posso fare un controllo del rischio di caduta, della vista e dei farmaci?" },
  { id: "sintomi", t: "Dolore al petto, fiato corto o capogiri sotto sforzo", d: "Questi sintomi richiedono esami prima di cominciare?" },
  { id: "gravidanza", t: "Gravidanza o parto recente", d: "Nella mia gravidanza ci sono motivi per limitare il movimento? Quando riprendere dopo il parto?" },
  { id: "farmaci", t: "Farmaci che danno capogiri o rallentano il battito", d: "I miei farmaci cambiano il modo di misurare l'intensità? Posso muovermi a qualunque ora?" },
] as const;
const VORREI = ["Camminare", "Bici", "Nuoto", "Palestra", "Corsa", "Ballo", "Esercizi a casa", "Un corso AFA"];

export function FoglioPrimaDiCominciare() {
  const [sel, setSel] = useLocale<string[]>("cp-movimento-prima", []);
  const [vorrei, setVorrei] = useLocale<string[]>("cp-movimento-vorrei", []);
  const [copiato, setCopiato] = useState(false);
  const scelte = SITUAZIONI.filter((s) => sel.includes(s.id));
  const domande = useMemo(
    () => [
      ...scelte.map((s) => s.d),
      ...(vorrei.length ? [`Vorrei cominciare con: ${vorrei.join(", ").toLowerCase()}. Va bene nel mio caso? Da quanti minuti parto?`] : []),
      "Quali segnali mi devono far fermare e chiamarla?",
      "Esiste nella mia zona un gruppo di cammino o un corso di attività fisica adattata?",
    ],
    [scelte, vorrei],
  );
  async function copia() {
    const t = ["Prima di cominciare a muovermi (Cura Privata)", "", "La mia situazione:", ...(scelte.length ? scelte.map((s) => `  • ${s.t}`) : ["  • Nessuna delle situazioni dell'elenco"]), "", "Le mie domande:", ...domande.map((d) => `  • ${d}`)].join("\n");
    try {
      await navigator.clipboard.writeText(t);
      setCopiato(true);
      setTimeout(() => setCopiato(false), 1800);
    } catch {
      /* niente */
    }
  }
  return (
    <div className="ss-box mo-foglio" data-testid="foglio-prima">
      <fieldset className="ss-gr mo-noprint">
        <legend>Che cosa ti riguarda?</legend>
        <ul className="mo-check">
          {SITUAZIONI.map((s) => (
            <li key={s.id}>
              <label className="st-toggle">
                <input type="checkbox" checked={sel.includes(s.id)} onChange={() => setSel(sel.includes(s.id) ? sel.filter((x) => x !== s.id) : [...sel, s.id])} data-testid={`prima-${s.id}`} />
                {s.t}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset className="ss-gr mo-noprint">
        <legend>Che cosa vorresti fare?</legend>
        <div className="st-scelte st-scelte-pic" role="group" aria-label="Attività che vorresti fare">
          {VORREI.map((v) => (
            <button key={v} type="button" className="st-chip st-chip-pic" aria-pressed={vorrei.includes(v)} onClick={() => setVorrei(vorrei.includes(v) ? vorrei.filter((x) => x !== v) : [...vorrei, v])}>
              {v}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mo-foglio-carta" data-testid="foglio-carta">
        <p className="mo-foglio-h">Prima di cominciare a muovermi</p>
        <p className="mo-foglio-sub">Foglio per il medico · preparato con Cura Privata · non contiene diagnosi</p>
        <p className="mo-foglio-k">La mia situazione</p>
        <ul>{scelte.length ? scelte.map((s) => <li key={s.id}>{s.t}</li>) : <li>Nessuna delle situazioni dell’elenco</li>}</ul>
        <p className="mo-foglio-k">Le mie domande</p>
        <ol>
          {domande.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ol>
        <p className="mo-foglio-k">Note del medico</p>
        <div className="mo-foglio-righe" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="st-azioni st-azioni-sx mo-noprint">
        <button type="button" className="ss-btn" onClick={() => window.print()} data-testid="foglio-stampa">
          <Printer aria-hidden /> Stampa o salva in PDF
        </button>
        <button type="button" className="ss-btn ss-btn-line" onClick={copia}>
          <Copy aria-hidden /> {copiato ? "Copiato" : "Copia il testo"}
        </button>
        <Link prefetch={false} href="/strumenti/domande-per-il-medico" className="ss-link">
          Altre domande, per gli esami
        </Link>
      </div>
      <p className="ss-nota mo-noprint">Le spunte restano solo su questo telefono. Il foglio non dice se puoi o non puoi muoverti: lo decide il medico, con te.</p>
    </div>
  );
}
