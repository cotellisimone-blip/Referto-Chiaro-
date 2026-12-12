import type { Autovalutazione } from "@/content/sonno/schema";

/**
 * Calcolo delle autovalutazioni del sonno (22/11/2026). Somma delle risposte che contano nel punteggio, fascia a parole,
 * avvisi legati a una risposta. Tutto nel browser: le risposte non vanno a nessun server.
 *
 * Il risultato si può salvare SUL DISPOSITIVO (localStorage) solo se la persona lo chiede, per aggiungerlo al foglio per
 * il medico del diario del sonno. Si salvano la fascia e una riga, non le singole risposte.
 */

export type Risposte = Record<string, number | undefined>;

/** 11/12/2026: le autovalutazioni dello stress hanno la stessa forma, con slug diversi. */
export type AutovalutazioneLike = Omit<Autovalutazione, "slug"> & { slug: string };

/** 27/11/2026: «Non lo so» è una risposta in ogni domanda. Non aggiunge punti, ma il risultato lo dice (può essere più basso del vero). */
export const NON_LO_SO = -1;

export interface Esito {
  punti: number;
  massimo: number;
  fascia: { titolo: string; testo: string };
  avvisi: { tono: "attenzione" | "nota"; titolo: string; testo: string }[];
  completo: boolean;
  /** Quante domande hanno «Non lo so». */
  nonSo: number;
}

const conta = (d: AutovalutazioneLike["domande"][number]) => d.contaNelPunteggio !== false;

export function calcolaEsito(a: AutovalutazioneLike, r: Risposte): Esito {
  const valide = a.domande.filter(conta);
  const punti = valide.reduce((s, d) => s + Math.max(0, r[d.id] ?? 0), 0);
  const massimo = valide.reduce((s, d) => s + Math.max(...d.opzioni.map((o) => o.v)), 0);
  const fascia = a.fasce.find((f) => punti >= f.min && punti <= f.max) ?? a.fasce[a.fasce.length - 1];
  const avvisi = a.avvisi.filter((v) => (r[v.domanda] ?? -1) >= v.daValore).map(({ tono, titolo, testo }) => ({ tono, titolo, testo }));
  const completo = a.domande.every((d) => r[d.id] !== undefined);
  const nonSo = a.domande.filter((d) => r[d.id] === NON_LO_SO).length;
  return { punti, massimo, fascia: { titolo: fascia.titolo, testo: fascia.testo }, avvisi, completo, nonSo };
}

export interface RisultatoSalvato {
  slug: string;
  porta: string;
  fascia: string;
  punti: number;
  massimo: number;
  data: string;
  /** Avvisi scattati (solo il titolo). */
  avvisi: string[];
  /** Risposte «Non lo so» (27/11/2026; assente nei risultati salvati prima). */
  nonSo?: number;
}

export const CHIAVE_RISULTATI = "cp-sonno-autovalutazioni";
/** 11/12/2026: le autovalutazioni dello stress vanno nel foglio del diario dello stress. */
export const CHIAVE_RISULTATI_STRESS = "cp-stress-autovalutazioni";
/** 12/12/2026: le autovalutazioni del movimento: il livello del percorso e il foglio del diario del movimento. */
export const CHIAVE_RISULTATI_MOVIMENTO = "cp-movimento-autovalutazioni";

/** Una riga per il foglio del medico: «Quanto pesa l'insonnia (22/11/2026): molti segnali, 12 su 15 · Da più di tre mesi». */
export function rigaPerIlMedico(x: RisultatoSalvato): string {
  const [a, m, g] = x.data.split("-");
  const nonSo = x.nonSo ? ` · ${x.nonSo === 1 ? "una risposta" : `${x.nonSo} risposte`} «non lo so»` : "";
  const extra = (x.avvisi.length ? ` · ${x.avvisi.join(" · ")}` : "") + nonSo;
  return `${x.porta} (${g}/${m}/${a}): ${x.fascia.toLowerCase()}, ${x.punti} su ${x.massimo} con le domande di Cura Privata${extra}`;
}

function leggiTutti(chiave = CHIAVE_RISULTATI): Record<string, RisultatoSalvato> {
  try {
    const raw = window.localStorage.getItem(chiave);
    const v = raw ? JSON.parse(raw) : {};
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

export function leggiRisultati(chiave = CHIAVE_RISULTATI): RisultatoSalvato[] {
  return Object.values(leggiTutti(chiave)).sort((a, b) => a.slug.localeCompare(b.slug));
}

export function salvaRisultato(x: RisultatoSalvato, chiave = CHIAVE_RISULTATI): boolean {
  try {
    const tutti = leggiTutti(chiave);
    tutti[x.slug] = x;
    window.localStorage.setItem(chiave, JSON.stringify(tutti));
    return true;
  } catch {
    return false;
  }
}

export function cancellaRisultati(chiave = CHIAVE_RISULTATI): void {
  try {
    window.localStorage.removeItem(chiave);
  } catch {
    /* niente da fare */
  }
}
