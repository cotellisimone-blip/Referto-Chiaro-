import type { ExtractedDocument } from "@/domain/extraction/schema";
import { isReadable } from "@/domain/extraction/schema";
import { parseLocaleNumber } from "@/domain/extraction/numbers";
import { parseReferenceRange, positionInPrintedRange, type RangePosition } from "@/domain/extraction/reference";
import { guideForExam } from "@/domain/reporting/enrich";
import { valoriPerGuida, valoreHref } from "@/content/valori";
import { firstSentence } from "@/lib/prima-frase";

/**
 * 5/12/2026 (punto 7 dei «20 punti»): un pezzo del risultato PRIMA di pagare. Si paga più volentieri una cosa che si è
 * già vista funzionare. L'anteprima usa solo dati già sul foglio e testi già pubblici del sito (le guide):
 *  - quanti valori confermati stanno dentro o fuori dall'intervallo stampato (nessun giudizio clinico);
 *  - per i primi due valori: che cosa misura l'esame (prima frase della guida) e dove cade il numero.
 * Nessuna chiamata all'AI e nessun costo: la spiegazione completa resta nel report.
 */
export interface AnteprimaVoce {
  nome: string;
  valore: string;
  unita: string | null;
  intervallo: string | null;
  posizione: RangePosition;
  cheCosaMisura: string | null;
  guida: string | null;
  /** Pagina «valore alto/basso» quando il numero è fuori dall'intervallo e la pagina esiste. */
  paginaValore: string | null;
}

export interface Anteprima {
  confermati: number;
  dentro: number;
  fuori: number;
  nonConfrontabili: number;
  voci: AnteprimaVoce[];
  /** Quanti altri valori spiega il report completo. */
  altri: number;
}

export function buildAnteprima(doc: ExtractedDocument, confirmedIds: string[], quante = 2): Anteprima {
  const ok = new Set(confirmedIds);
  const obs = doc.observations.filter((o) => ok.has(o.id) && isReadable(o));
  const conPos = obs.map((o) => {
    const n = parseLocaleNumber(o.valueRaw);
    return { o, pos: positionInPrintedRange(n.ok ? n.value : null, parseReferenceRange(o.referenceRaw)) };
  });
  // Prima i valori fuori dall'intervallo (sono quelli che preoccupano), poi gli altri, nell'ordine del foglio.
  const ordinati = [...conPos.filter((x) => x.pos === "above-range" || x.pos === "below-range"), ...conPos.filter((x) => x.pos === "inside"), ...conPos.filter((x) => x.pos === "not-comparable")];
  const voci = ordinati.slice(0, quante).map(({ o, pos }): AnteprimaVoce => {
    const g = guideForExam(o.nameRaw);
    const dir = pos === "above-range" ? "alto" : pos === "below-range" ? "basso" : null;
    const pv = g && dir ? valoriPerGuida(g.slug).find((v) => v.direzione === dir) : undefined;
    return {
      nome: o.nameRaw,
      valore: o.valueRaw ?? "",
      unita: o.unitRaw,
      intervallo: o.referenceRaw,
      posizione: pos,
      cheCosaMisura: g ? firstSentence(g.sections.whatItMeasures[0]) : null,
      guida: g ? `/guide/${g.slug}` : null,
      paginaValore: pv ? valoreHref(pv.slug) : null,
    };
  });
  return {
    confermati: obs.length,
    dentro: conPos.filter((x) => x.pos === "inside").length,
    fuori: conPos.filter((x) => x.pos === "above-range" || x.pos === "below-range").length,
    nonConfrontabili: conPos.filter((x) => x.pos === "not-comparable").length,
    voci,
    altri: Math.max(0, obs.length - voci.length),
  };
}
