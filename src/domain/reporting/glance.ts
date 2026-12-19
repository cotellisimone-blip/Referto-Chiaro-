import { parseLocaleNumber } from "@/domain/extraction/numbers";
import { parseReferenceRange, positionInPrintedRange, type RangePosition, type ReferenceRange } from "@/domain/extraction/reference";
import type { Explanation, ExplanationItem } from "./explanation-schema";

/**
 * «A colpo d'occhio» (ciclo 5): dove cade ogni numero rispetto all'intervallo STAMPATO sul referto.
 *
 * È un confronto tra numeri, calcolato dal codice e mai dall'AI: stesso calcolo della frase
 * `printedRangeNote`. Non è un giudizio clinico e i testi non usano aggettivi clinici.
 * Lo stesso modulo serve la pagina del report, il PDF e le domande per il medico.
 */

export interface ItemGlance {
  position: RangePosition;
  /** «Dentro l'intervallo stampato», «Sopra…», «Sotto…», «Non confrontabile». */
  label: string;
  /** Una parola, per elenchi e tabelle strette. */
  short: "Dentro" | "Sopra" | "Sotto" | "Non confrontabile";
  /** Disegno schematico della barra, in percentuale: fascia dell'intervallo, punto del valore, etichette dei limiti. */
  bar: { bandStart: number; bandEnd: number; marker: number; ticks: { at: number; text: string }[] } | null;
  /**
   * 15/12/2026 (sezione «Capisci» rifatta): la lettura di primo livello, una frase scritta dal codice con i numeri del
   * referto: il valore, i valori di riferimento come li indica il laboratorio e, se il numero è fuori, di quanto.
   * Mai aggettivi clinici: «sopra» e «sotto» sono posizioni, non giudizi.
   */
  frase: string;
  /** Di quanto il numero è fuori dal limite più vicino, a parole: «19 in più del limite, circa il 17%». Solo se è fuori. */
  distanza: string | null;
  /** Perché un numero non si confronta, detto alla persona. Solo per «non confrontabile». */
  perche: string | null;
  /** I valori di riferimento a parole: «da 70 a 99», «meno di 115». */
  riferimento: string | null;
}

/**
 * 15/12/2026: «valori di riferimento», la parola che il referto italiano stampa davvero, al posto di «intervallo
 * stampato» (revisione dell'esperto di lettura dei referti: per una persona anziana «intervallo stampato» non diceva niente).
 */
const LABEL: Record<RangePosition, ItemGlance["label"]> = {
  inside: "Dentro i valori del laboratorio",
  "above-range": "Sopra i valori del laboratorio",
  "below-range": "Sotto i valori del laboratorio",
  "not-comparable": "Non confrontabile con i valori del laboratorio",
};
const SHORT: Record<RangePosition, ItemGlance["short"]> = { inside: "Dentro", "above-range": "Sopra", "below-range": "Sotto", "not-comparable": "Non confrontabile" };

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** I limiti scritti come sul referto: si ritagliano dal testo stampato, non si riformattano. */
function printedLimits(raw: string): string[] {
  return raw.match(/\d+(?:[.,]\d+)*/g) ?? [];
}

/**
 * Geometria schematica: la fascia non è in scala clinica, mostra solo da che parte del limite sta il numero.
 * Tra due limiti la fascia occupa il centro; con un solo limite parte dal bordo.
 */
function barFor(value: number, range: ReferenceRange, raw: string, position: RangePosition): ItemGlance["bar"] {
  const lim = printedLimits(raw);
  let bandStart: number, bandEnd: number, marker: number;
  if (range.kind === "between") {
    bandStart = 22;
    bandEnd = 78;
    const span = range.high - range.low;
    marker = span > 0 ? bandStart + ((value - range.low) / span) * (bandEnd - bandStart) : 50;
  } else if (range.kind === "below") {
    bandStart = 0;
    bandEnd = 70;
    marker = range.high > 0 ? (value / range.high) * bandEnd : 50;
  } else if (range.kind === "above") {
    bandStart = 30;
    bandEnd = 100;
    marker = range.low > 0 ? (value / range.low) * bandStart : 50;
  } else return null;
  // Il punto resta sempre dal lato giusto del limite e dentro la barra, anche per valori molto lontani.
  if (position === "inside") marker = clamp(marker, bandStart + 5, bandEnd - 5);
  else if (position === "above-range") marker = clamp(marker, bandEnd + 7, 95);
  else marker = clamp(marker, 5, bandStart - 7);
  const ticks =
    range.kind === "between"
      ? lim.length >= 2
        ? [
            { at: bandStart, text: lim[0] },
            { at: bandEnd, text: lim[1] },
          ]
        : []
      : lim.length >= 1
        ? [{ at: range.kind === "below" ? bandEnd : bandStart, text: lim[0] }]
        : [];
  return { bandStart, bandEnd, marker: Math.round(marker * 10) / 10, ticks };
}

/** Un numero scritto all'italiana, con tanti decimali quanti ne ha il referto (al massimo 2). */
function fmt(n: number, decimals: number): string {
  return new Intl.NumberFormat("it-IT", { minimumFractionDigits: 0, maximumFractionDigits: Math.min(2, decimals) }).format(n);
}
const decimalsOf = (...raw: string[]) => Math.max(0, ...raw.map((r) => (r.match(/[.,](\d+)$/)?.[1].length ?? 0)));

function riferimentoAParole(range: ReferenceRange, raw: string): string | null {
  const lim = printedLimits(raw);
  if (range.kind === "between" && lim.length >= 2) return `da ${lim[0]} a ${lim[1]}`;
  if (range.kind === "below" && lim.length) return `${range.inclusive ? "fino a" : "meno di"} ${lim[0]}`;
  if (range.kind === "above" && lim.length) return `${range.inclusive ? "almeno" : "più di"} ${lim[0]}`;
  return null;
}

function distanzaAParole(value: number, range: ReferenceRange, position: RangePosition, rawValue: string, rawRef: string): string | null {
  let limit: number | null = null;
  if (position === "above-range") limit = range.kind === "between" || range.kind === "below" ? range.high : null;
  else if (position === "below-range") limit = range.kind === "between" ? range.low : range.kind === "above" ? range.low : null;
  if (limit == null) return null;
  const diff = Math.abs(value - limit);
  const dec = decimalsOf(rawValue, ...printedLimits(rawRef));
  const pct = limit !== 0 ? (diff / Math.abs(limit)) * 100 : null;
  const verso = position === "above-range" ? "in più del limite" : "in meno del limite";
  const quanto = pct == null ? "" : pct < 1 ? ", meno dell'1%" : `, circa il ${Math.round(pct)}%`;
  return `${fmt(diff, dec)} ${verso}${quanto}`;
}

const PERCHE = {
  parole: "Il risultato è scritto a parole o con un simbolo, non con un numero: si legge così com'è sul foglio.",
  manca: "Su questa riga il laboratorio non ha stampato valori di riferimento: chiedi al medico come leggerla.",
  forma: "I valori di riferimento sono scritti in una forma che non confrontiamo in automatico, per esempio divisi per età o per sesso: leggili sul foglio.",
} as const;

export function itemGlance(item: Pick<ExplanationItem, "originalValueExact" | "originalReferenceExact"> & { originalUnitExact?: string | null }): ItemGlance {
  const num = parseLocaleNumber(item.originalValueExact);
  const raw = item.originalReferenceExact ?? "";
  const range = parseReferenceRange(item.originalReferenceExact);
  const position = positionInPrintedRange(num.ok ? num.value : null, range);
  const bar = num.ok && position !== "not-comparable" ? barFor(num.value, range, raw, position) : null;
  const riferimento = riferimentoAParole(range, raw);
  const unit = item.originalUnitExact ? ` ${item.originalUnitExact}` : "";
  const valore = `${item.originalValueExact}${unit}`;
  const distanza = num.ok ? distanzaAParole(num.value, range, position, item.originalValueExact, raw) : null;
  let perche: string | null = null;
  let frase: string;
  if (position === "not-comparable") {
    perche = !num.ok ? PERCHE.parole : !raw.trim() ? PERCHE.manca : PERCHE.forma;
    frase = `Sul referto: ${valore}. ${perche}`;
  } else if (position === "inside") {
    frase = `Il tuo numero è ${valore}. Il laboratorio indica ${riferimento ?? raw}: il numero è dentro questi valori.`;
  } else {
    const lato = position === "above-range" ? "sopra" : "sotto";
    frase = `Il tuo numero è ${valore}. Il laboratorio indica ${riferimento ?? raw}: il numero è ${lato}${distanza ? `, ${distanza}` : ""}.`;
  }
  return { position, label: LABEL[position], short: SHORT[position], bar, frase, distanza, perche, riferimento };
}

/**
 * Segni che il laboratorio stampa accanto a un valore (H, L, asterischi, frecce). Si ripetono così come sono: non sono
 * nostri e non li interpretiamo. Letti dalla fine della riga citata.
 */
export function segnoDelLaboratorio(excerpt: string | null | undefined): string | null {
  const m = (excerpt ?? "").trim().match(/(?:^|\s)(\*{1,3}|H|L|\(H\)|\(L\)|↑|↓|!)$/);
  return m ? m[1] : null;
}

export interface ReportGlance {
  total: number;
  inside: number;
  above: number;
  below: number;
  notComparable: number;
  outside: number;
  /** Voci nell'ordine di lettura: prima quelle fuori dall'intervallo stampato, poi le altre, ognuna nell'ordine del referto. */
  ordered: { item: ExplanationItem; glance: ItemGlance }[];
  /** Una frase sola, senza numeri del referto: «4 dentro l'intervallo stampato, 1 sopra.» */
  sentence: string;
}

const RANK: Record<RangePosition, number> = { "above-range": 0, "below-range": 0, "not-comparable": 1, inside: 2 };

export function reportGlance(explanation: Pick<Explanation, "items">): ReportGlance {
  const rows = explanation.items.map((item) => ({ item, glance: itemGlance(item) }));
  const count = (p: RangePosition) => rows.filter((r) => r.glance.position === p).length;
  const inside = count("inside");
  const above = count("above-range");
  const below = count("below-range");
  const notComparable = count("not-comparable");
  const parts: string[] = [];
  if (inside) parts.push(`${inside} dentro i valori del laboratorio`);
  if (above) parts.push(`${above} sopra`);
  if (below) parts.push(`${below} sotto`);
  if (notComparable) parts.push(`${notComparable} non ${notComparable === 1 ? "confrontabile" : "confrontabili"}`);
  const ordered = rows.map((r, i) => ({ r, i })).sort((a, b) => RANK[a.r.glance.position] - RANK[b.r.glance.position] || a.i - b.i).map((x) => x.r);
  return { total: rows.length, inside, above, below, notComparable, outside: above + below, ordered, sentence: `${parts.join(", ")}.` };
}

const listIt = (names: string[]) => (names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} e ${names[names.length - 1]}`);

/**
 * Domande per il medico sui valori fuori dall'intervallo stampato: nominano l'esame, così la persona
 * sa che cosa chiedere. Restano domande: nessuna interpretazione. Sostituiscono la domanda generica.
 */
export function outOfRangeQuestions(items: Pick<ExplanationItem, "nameExact" | "originalValueExact" | "originalReferenceExact">[]): string[] {
  const above: string[] = [];
  const below: string[] = [];
  for (const it of items) {
    const p = itemGlance(it).position;
    if (p === "above-range") above.push(it.nameExact);
    else if (p === "below-range") below.push(it.nameExact);
  }
  const ask = (names: string[], side: "sopra" | "sotto") =>
    names.length > 3
      ? `Più valori sono ${side} i valori di riferimento del laboratorio: che cosa significa nel mio caso, se significa qualcosa?`
      : `${listIt(names)}: ${names.length === 1 ? "il numero è" : "i numeri sono"} ${side} i valori di riferimento del laboratorio. Che cosa significa nel mio caso, se significa qualcosa?`;
  return [...(above.length ? [ask(above, "sopra")] : []), ...(below.length ? [ask(below, "sotto")] : [])];
}
