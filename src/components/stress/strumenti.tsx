"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CalendarPlus, Check, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { lunediIso, oggiIso, useLocale, useOggi } from "@/components/strumenti-salute/memoria";
import { salvaFile } from "@/components/diari/file";
import { GESTI_SETTIMANA_1_TITOLO, GESTI_SETTIMANA_2_TITOLO, GESTI_STRESS } from "@/content/stress";
import { buildPausaIcs } from "@/domain/stress/promemoria";

/**
 * Gli strumenti della sezione stress (11/12/2026, «sezione più debole», punti 10–12). Tutto nel browser: niente account,
 * niente dati a noi. Quello che si ricorda (i giorni del respiro, le spunte del percorso) resta su questo dispositivo.
 * Sono esercizi di rilassamento dalle guide del servizio sanitario inglese, non una cura.
 */

// ---------------------------------------------------------------------------------------------------------------------
// Respiro guidato
// ---------------------------------------------------------------------------------------------------------------------

type Fase = "dentro" | "trattieni" | "fuori" | "pausa";
interface Ritmo {
  id: string;
  nome: string;
  sotto: string;
  fasi: [Fase, number][];
}
export const RITMI: Ritmo[] = [
  { id: "lento", nome: "Lento", sotto: "4 dentro · 6 fuori", fasi: [["dentro", 4], ["fuori", 6]] },
  { id: "pari", nome: "Pari", sotto: "5 dentro · 5 fuori", fasi: [["dentro", 5], ["fuori", 5]] },
  { id: "quadrato", nome: "Quadrato", sotto: "4 · 4 · 4 · 4", fasi: [["dentro", 4], ["trattieni", 4], ["fuori", 4], ["pausa", 4]] },
];
const DURATE = [1, 2, 5];
const PAROLA: Record<Fase, string> = { dentro: "Inspira dal naso", trattieni: "Trattieni, senza sforzo", fuori: "Espira piano dalla bocca", pausa: "Resta vuoto, tranquillo" };

/** In quale fase del ritmo si è al secondo `t`, e quanti secondi mancano alla fine della fase. */
export function faseAl(r: Ritmo, t: number): { fase: Fase; resta: number; durata: number; indice: number } {
  const ciclo = r.fasi.reduce((a, [, s]) => a + s, 0);
  let pos = t % ciclo;
  for (let i = 0; i < r.fasi.length; i++) {
    const [fase, s] = r.fasi[i];
    if (pos < s) return { fase, resta: s - pos, durata: s, indice: i };
    pos -= s;
  }
  return { fase: r.fasi[0][0], resta: r.fasi[0][1], durata: r.fasi[0][1], indice: 0 };
}

function useSuono() {
  const ctx = useRef<AudioContext | null>(null);
  return {
    sblocca() {
      try {
        const W = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
        const C = W.AudioContext ?? W.webkitAudioContext;
        if (C && !ctx.current) ctx.current = new C();
        void ctx.current?.resume();
      } catch {
        /* niente suono */
      }
    },
    tono(fase: Fase) {
      const c = ctx.current;
      if (!c) return;
      const o = c.createOscillator();
      const g = c.createGain();
      const [da, a] = fase === "dentro" ? [262, 392] : fase === "fuori" ? [392, 262] : [330, 330];
      o.type = "sine";
      o.frequency.setValueAtTime(da, c.currentTime);
      o.frequency.linearRampToValueAtTime(a, c.currentTime + 0.6);
      g.gain.setValueAtTime(0, c.currentTime);
      g.gain.linearRampToValueAtTime(fase === "trattieni" || fase === "pausa" ? 0.025 : 0.06, c.currentTime + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.9);
      o.connect(g).connect(c.destination);
      o.start();
      o.stop(c.currentTime + 1);
    },
  };
}

export function RespiroGuidato() {
  const [ritmoId, setRitmoId] = useState("lento");
  const [minuti, setMinuti] = useState(2);
  const [vibra, setVibra] = useState(false);
  const [suono, setSuono] = useState(false);
  const [puoVibrare, setPuoVibrare] = useState(false);
  const [on, setOn] = useState(false);
  const [t, setT] = useState(0);
  const [mem, setMem] = useLocale<{ giorni: string[] }>("cp-stress-respiro", { giorni: [] });
  const adesso = useOggi();
  const audio = useSuono();
  const ritmo = RITMI.find((r) => r.id === ritmoId) ?? RITMI[0];
  const durata = minuti * 60;
  const finito = t >= durata;
  const f = faseAl(ritmo, t);
  const ultimaFase = useRef<string>("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- la vibrazione esiste solo sul telefono
    setPuoVibrare(typeof navigator !== "undefined" && typeof navigator.vibrate === "function");
  }, []);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setT((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [on]);
  useEffect(() => {
    if (!on) return;
    if (finito) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- fine dell'esercizio
      setOn(false);
      if (adesso) {
        const oggi = oggiIso(adesso);
        if (!mem.giorni.includes(oggi)) setMem({ giorni: [...mem.giorni, oggi].slice(-60) });
      }
      return;
    }
    const chiave = `${Math.floor(t / ritmo.fasi.reduce((a, [, s]) => a + s, 0))}-${f.indice}`;
    if (chiave === ultimaFase.current) return;
    ultimaFase.current = chiave;
    if (vibra && puoVibrare) navigator.vibrate(f.fase === "dentro" ? 80 : f.fase === "fuori" ? [40, 80, 40] : 25);
    if (suono) audio.tono(f.fase);
  }, [on, t, finito, f.fase, f.indice, ritmo, vibra, suono, puoVibrare, audio, adesso, mem, setMem]);

  const settimana = useMemo(() => {
    if (!adesso) return [] as { g: string; fatto: boolean; oggi: boolean }[];
    const lun = new Date(`${lunediIso(adesso)}T12:00:00`);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(lun);
      d.setDate(lun.getDate() + i);
      const g = oggiIso(d);
      return { g, fatto: mem.giorni.includes(g), oggi: g === oggiIso(adesso) };
    });
  }, [adesso, mem.giorni]);
  const fattiSettimana = settimana.filter((x) => x.fatto).length;
  const grande = on && (f.fase === "dentro" || f.fase === "trattieni");
  const resta = Math.max(0, durata - t);

  function via() {
    if (suono) audio.sblocca();
    if (finito) {
      setT(0);
      ultimaFase.current = "";
    }
    setOn(!on);
  }

  return (
    <div className="ss-box st-resp" data-testid="respiro" data-ritmo={ritmo.id}>
      <div className="st-scelte" role="group" aria-label="Ritmo del respiro">
        {RITMI.map((r) => (
          <button key={r.id} type="button" className="st-chip" aria-pressed={r.id === ritmoId} disabled={on} onClick={() => { setRitmoId(r.id); setT(0); }} data-testid={`ritmo-${r.id}`}>
            <b>{r.nome}</b>
            <small>{r.sotto}</small>
          </button>
        ))}
      </div>
      <div className="st-stage">
        <div
          className={`st-cerchio${on ? (grande ? " is-in" : " is-out") : ""}`}
          style={{ ["--st-dur" as string]: `${on ? f.durata : 0.4}s` }}
          aria-hidden="true"
        >
          <span className="st-cerchio-n">{on ? f.resta : ""}</span>
        </div>
      </div>
      <p className="st-resp-t" aria-live="polite">
        {!on && t === 0 ? "Siediti comodo. Quando vuoi, premi «Comincia»." : finito ? "Fatto. Come va adesso?" : !on ? "In pausa." : PAROLA[f.fase]}
      </p>
      <p className="ss-nota">
        {Math.floor(resta / 60)}:{String(resta % 60).padStart(2, "0")} rimasti · {ritmo.sotto}
      </p>
      <div className="st-azioni">
        <button type="button" className="ss-btn st-btn-big" onClick={via} data-testid="respiro-via">
          {on ? <Pause aria-hidden /> : <Play aria-hidden />} {on ? "Pausa" : t > 0 && !finito ? "Riprendi" : "Comincia"}
        </button>
        {t > 0 && !on ? (
          <button type="button" className="ss-link" onClick={() => { setT(0); ultimaFase.current = ""; }}>
            <RotateCcw aria-hidden /> Da capo
          </button>
        ) : null}
      </div>
      <div className="st-opzioni">
        <div className="st-scelte st-scelte-pic" role="group" aria-label="Durata">
          {DURATE.map((m) => (
            <button key={m} type="button" className="st-chip st-chip-pic" aria-pressed={m === minuti} disabled={on} onClick={() => { setMinuti(m); setT(0); }}>
              {m} min
            </button>
          ))}
        </div>
        <label className="st-toggle">
          <input type="checkbox" checked={suono} onChange={(e) => { setSuono(e.target.checked); if (e.target.checked) audio.sblocca(); }} />
          <span>Un suono leggero a ogni cambio</span>
        </label>
        {puoVibrare ? (
          <label className="st-toggle">
            <input type="checkbox" checked={vibra} onChange={(e) => setVibra(e.target.checked)} />
            <span>Vibrazione, per farlo a occhi chiusi</span>
          </label>
        ) : null}
      </div>
      {settimana.length ? (
        <div className="st-sett" data-testid="respiro-settimana">
          <p className="st-sett-t">
            Questa settimana: <b>{fattiSettimana === 0 ? "ancora nessun giorno" : fattiSettimana === 1 ? "1 giorno" : `${fattiSettimana} giorni`}</b>
          </p>
          <ol className="st-sett-g" aria-hidden="true">
            {settimana.map((x, i) => (
              <li key={x.g} data-fatto={x.fatto || undefined} data-oggi={x.oggi || undefined}>
                <span>{["L", "M", "M", "G", "V", "S", "D"][i]}</span>
                {x.fatto ? <Check /> : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
      <p className="ss-nota">Se ti gira la testa, torna a respirare normalmente. È un esercizio di rilassamento: non sostituisce l&apos;aiuto di un medico o di uno psicologo. I giorni restano solo su questo dispositivo.</p>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Guide a tempo: rilassamento muscolare e pausa in ufficio
// ---------------------------------------------------------------------------------------------------------------------

export interface PassoGuida {
  t: string;
  s: string;
  secondi: number;
  /** «stringi» e «lascia» cambiano il disegno; «altro» è neutro. */
  tipo?: "stringi" | "lascia" | "altro";
}

const gruppo = (dove: string, come: string): PassoGuida[] => [
  { t: `Stringi: ${dove}`, s: `${come} Tieni per cinque secondi, senza farti male.`, secondi: 5, tipo: "stringi" },
  { t: "Lascia andare", s: `Molla di colpo e senti la differenza: ${dove.toLowerCase()} più pesanti, più caldi. Respira piano.`, secondi: 10, tipo: "lascia" },
];

/** Il rilassamento muscolare progressivo, sulla traccia di NHS inform: circa quattro minuti. */
export const RILASSAMENTO: PassoGuida[] = [
  { t: "Mettiti comodo", s: "Seduto o sdraiato, gli occhi chiusi se vuoi. Fai tre respiri lenti, con l'espirazione lunga.", secondi: 15, tipo: "altro" },
  ...gruppo("Mani", "Chiudi i pugni forte."),
  ...gruppo("Braccia", "Piega i gomiti e stringi i muscoli delle braccia."),
  ...gruppo("Spalle", "Alza le spalle verso le orecchie."),
  ...gruppo("Fronte", "Alza le sopracciglia più che puoi."),
  ...gruppo("Occhi e viso", "Chiudi gli occhi stretti e arriccia il naso."),
  ...gruppo("Mascella", "Stringi i denti, senza esagerare."),
  ...gruppo("Pancia", "Tira dentro la pancia, come per prepararti a un colpo."),
  ...gruppo("Gambe", "Stendi le gambe e stringi le cosce."),
  ...gruppo("Piedi", "Punta le dita dei piedi verso il viso."),
  { t: "Resta così", s: "Lascia il corpo pesante. Senti il respiro che va e viene da solo. Quando vuoi, muovi piano mani e piedi e apri gli occhi.", secondi: 30, tipo: "altro" },
];

/** Cinque minuti di pausa per chi lavora seduto. */
export const PAUSA: PassoGuida[] = [
  { t: "Alzati", s: "Allontanati dallo schermo. In piedi, scuoti piano mani e braccia, come per asciugarle.", secondi: 45, tipo: "altro" },
  { t: "Spalle e collo", s: "Disegna cerchi lenti con le spalle, cinque all'indietro e cinque in avanti. Poi porta piano l'orecchio verso la spalla, da una parte e dall'altra.", secondi: 60, tipo: "altro" },
  { t: "Guarda lontano", s: "Da una finestra, o in fondo alla stanza: lascia riposare gli occhi su qualcosa di lontano.", secondi: 45, tipo: "altro" },
  { t: "Respira lento", s: "Quattro secondi dentro dal naso, sei fuori dalla bocca. Le spalle scendono a ogni espirazione.", secondi: 60, tipo: "altro" },
  { t: "Due passi", s: "Fai due passi, anche solo fino alla porta e ritorno. Se puoi, sali una rampa di scale.", secondi: 45, tipo: "altro" },
  { t: "Un bicchiere d'acqua", s: "Bevi con calma. Prima di tornare al lavoro, scegli la prossima cosa da fare: una sola.", secondi: 45, tipo: "altro" },
];

export function GuidaTempo({ id, passi, titolo }: { id: string; passi: PassoGuida[]; titolo: string }) {
  const [i, setI] = useState(0);
  const [t, setT] = useState(0);
  const [on, setOn] = useState(false);
  const fine = i >= passi.length;
  const p = passi[Math.min(i, passi.length - 1)];
  const totale = passi.reduce((a, x) => a + x.secondi, 0);
  const trascorsi = passi.slice(0, i).reduce((a, x) => a + x.secondi, 0) + t;

  useEffect(() => {
    if (!on) return;
    const h = setInterval(() => setT((x) => x + 1), 1000);
    return () => clearInterval(h);
  }, [on]);
  useEffect(() => {
    if (!on || fine) return;
    if (t >= p.secondi) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- passo successivo
      setT(0);
      setI((x) => x + 1);
    }
  }, [t, on, fine, p.secondi]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fine della guida
    if (fine) setOn(false);
  }, [fine]);

  const vai = (n: number) => {
    setI(Math.max(0, Math.min(passi.length - 1, n)));
    setT(0);
  };
  const min = Math.round(totale / 60);
  return (
    <div className="ss-box st-guida" data-testid={`guida-${id}`} data-tipo={fine ? "fine" : (p.tipo ?? "altro")}>
      <div className="st-guida-h">
        <p className="ss-k">{titolo}</p>
        <p className="ss-nota">
          {fine ? "Fatto." : `Passo ${i + 1} di ${passi.length}`} · circa {min} minuti in tutto
        </p>
      </div>
      <div className="st-guida-barra" aria-hidden="true">
        <i style={{ width: `${Math.min(100, (trascorsi / totale) * 100)}%` }} />
      </div>
      <div className="st-guida-c" aria-live="polite">
        {fine ? (
          <>
            <p className="st-guida-t">Fatto. Come va adesso?</p>
            <p className="st-guida-s">Se ti fa bene, segnalo stasera nel diario dello stress: in due settimane vedrai che cosa aiuta di più.</p>
          </>
        ) : (
          <>
            <p className="st-guida-t">{p.t}</p>
            <p className="st-guida-s">{p.s}</p>
            {on ? (
              <p className="st-guida-n" aria-hidden="true">
                {p.secondi - t}
              </p>
            ) : null}
          </>
        )}
      </div>
      <div className="st-azioni">
        {fine ? (
          <button type="button" className="ss-btn st-btn-big" onClick={() => { vai(0); setOn(true); }}>
            <RotateCcw aria-hidden /> Ancora una volta
          </button>
        ) : (
          <>
            <button type="button" className="st-tondo" onClick={() => vai(i - 1)} disabled={i === 0} aria-label="Passo precedente">
              <ChevronLeft aria-hidden />
            </button>
            <button type="button" className="ss-btn st-btn-big" onClick={() => setOn(!on)} data-testid={`guida-${id}-via`}>
              {on ? <Pause aria-hidden /> : <Play aria-hidden />} {on ? "Pausa" : i > 0 || t > 0 ? "Riprendi" : "Comincia"}
            </button>
            <button type="button" className="st-tondo" onClick={() => vai(i + 1)} disabled={i >= passi.length - 1} aria-label="Passo successivo">
              <ChevronRight aria-hidden />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Promemoria della pausa nel calendario del telefono
// ---------------------------------------------------------------------------------------------------------------------

const ORARI_PAUSA = ["10:30", "13:30", "16:00", "21:30"];

export function PromemoriaPausa() {
  const [orari, setOrari] = useState<string[]>(["16:00"]);
  const [giorni, setGiorni] = useState(14);
  const [fatto, setFatto] = useState<null | "ok" | "no">(null);
  const adesso = useOggi();
  async function aggiungi() {
    if (!adesso || !orari.length) return;
    try {
      const ics = buildPausaIcs([...orari].sort(), giorni, oggiIso(adesso));
      await salvaFile("promemoria-pausa-cura-privata.ics", new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      setFatto("ok");
    } catch {
      setFatto("no");
    }
  }
  return (
    <div className="ss-box st-prom" data-testid="promemoria-pausa">
      <p className="ss-k">
        <CalendarPlus aria-hidden /> A che ora vuoi la pausa?
      </p>
      <div className="st-scelte st-scelte-pic" role="group" aria-label="Orari del promemoria">
        {ORARI_PAUSA.map((o) => {
          const sel = orari.includes(o);
          return (
            <button key={o} type="button" className="st-chip st-chip-pic" aria-pressed={sel} onClick={() => { setOrari(sel ? orari.filter((x) => x !== o) : [...orari, o]); setFatto(null); }}>
              {o}
            </button>
          );
        })}
      </div>
      <div className="st-scelte st-scelte-pic" role="group" aria-label="Per quanti giorni">
        {[7, 14, 30].map((g) => (
          <button key={g} type="button" className="st-chip st-chip-pic" aria-pressed={g === giorni} onClick={() => { setGiorni(g); setFatto(null); }}>
            {g} giorni
          </button>
        ))}
      </div>
      <button type="button" className="ss-btn" onClick={aggiungi} disabled={!orari.length || !adesso} data-testid="promemoria-pausa-via">
        <CalendarPlus aria-hidden /> Aggiungi al calendario del telefono
      </button>
      <p className="ss-nota" aria-live="polite">
        {fatto === "ok"
          ? "Fatto: apri il file e conferma nel calendario. Il promemoria dice solo «una pausa di due minuti», niente altro."
          : fatto === "no"
            ? "Questo browser non ha preparato il file. Puoi mettere il promemoria a mano nel calendario."
            : !orari.length
              ? "Scegli almeno un orario."
              : "Si crea un file per il calendario del telefono. Non ti scriviamo noi: niente email, niente notifiche dal sito."}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Il percorso di due settimane: un gesto al giorno
// ---------------------------------------------------------------------------------------------------------------------

export function PercorsoGesti() {
  const [p, setP] = useLocale<{ inizio: string | null; fatti: number[] }>("cp-stress-percorso", { inizio: null, fatti: [] });
  const adesso = useOggi();
  const oggi = adesso ? oggiIso(adesso) : "";
  const giorno = p.inizio && oggi ? Math.min(14, Math.max(1, Math.floor((Date.parse(oggi) - Date.parse(p.inizio)) / 86_400_000) + 1)) : 0;
  const g = GESTI_STRESS[Math.max(0, giorno - 1)];
  const settimane = [GESTI_SETTIMANA_1_TITOLO, GESTI_SETTIMANA_2_TITOLO];
  return (
    <div className="ss-box st-perc" data-testid="percorso-gesti" data-giorno={giorno}>
      {p.inizio ? (
        <div className="st-perc-oggi">
          <p className="ht-kicker">
            Giorno {giorno} di 14 · {p.fatti.length} {p.fatti.length === 1 ? "gesto fatto" : "gesti fatti"}
          </p>
          <p className="st-perc-t">{g.t}</p>
          <p className="st-perc-s">{g.perche}</p>
          <div className="st-azioni st-azioni-sx">
            <button
              type="button"
              className={p.fatti.includes(giorno) ? "ss-btn ss-btn-line" : "ss-btn"}
              aria-pressed={p.fatti.includes(giorno)}
              onClick={() => setP({ ...p, fatti: p.fatti.includes(giorno) ? p.fatti.filter((x) => x !== giorno) : [...p.fatti, giorno] })}
              data-testid="gesto-fatto"
            >
              <Check aria-hidden /> {p.fatti.includes(giorno) ? "Fatto · annulla" : "L'ho fatto"}
            </button>
            {g.href ? (
              <Link prefetch={false} href={g.href} className="ss-link">
                Vai allo strumento
              </Link>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="st-perc-oggi">
          <p className="ht-kicker">Due settimane · gratis · resta su questo telefono</p>
          <p className="st-perc-t">Un gesto piccolo al giorno, da due a venti minuti.</p>
          <p className="st-perc-s">La prima settimana per il corpo, la seconda per la testa. Il primo giorno è oggi.</p>
          <div className="st-azioni st-azioni-sx">
            <button type="button" className="ss-btn st-btn-big" disabled={!oggi} onClick={() => setP({ inizio: oggi, fatti: [] })} data-testid="percorso-comincia">
              <Play aria-hidden /> Comincio oggi
            </button>
          </div>
        </div>
      )}
      {settimane.map((titolo, w) => (
        <div key={titolo} className="st-perc-sett">
          <p className="st-perc-sett-t">{titolo}</p>
          <ol className="st-perc-l">
            {GESTI_STRESS.slice(w * 7, w * 7 + 7).map((x, k) => {
              const n = w * 7 + k + 1;
              const fatto = p.fatti.includes(n);
              const stato = fatto ? "fatto" : n === giorno ? "oggi" : n < giorno ? "saltato" : "dopo";
              return (
                <li key={n} data-stato={stato}>
                  <button
                    type="button"
                    className="st-perc-n"
                    aria-pressed={fatto}
                    disabled={!p.inizio || n > giorno}
                    aria-label={`Giorno ${n}: ${x.t}${fatto ? " (fatto)" : ""}`}
                    onClick={() => setP({ ...p, fatti: fatto ? p.fatti.filter((y) => y !== n) : [...p.fatti, n] })}
                  >
                    {fatto ? <Check aria-hidden /> : n}
                  </button>
                  <span className="st-perc-g">{x.t}</span>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
      {giorno >= 14 ? (
        <p className="st-perc-fine">
          Due settimane finite: {p.fatti.length} gesti su 14. Scegli i due che ti hanno fatto più bene e tienili. Poi scarica il{" "}
          <Link prefetch={false} href="/area-personale/diari/stress" className="link">
            foglio per il medico
          </Link>
          .
        </p>
      ) : null}
      {p.inizio ? (
        <button type="button" className="ss-link" onClick={() => setP({ inizio: null, fatti: [] })}>
          <RotateCcw aria-hidden /> Ricomincia da capo
        </button>
      ) : null}
    </div>
  );
}
