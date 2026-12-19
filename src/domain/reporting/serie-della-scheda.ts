import { formatItalianNumber, parseLocaleNumber } from "@/domain/extraction/numbers";
import { parseReferenceRange, positionInPrintedRange } from "@/domain/extraction/reference";
import { bandOf, fmtDate, type Series, type SeriesPoint } from "@/domain/famiglia/nel-tempo";
import type { HistoryPoint } from "./enrich";
import type { ExplanationItem } from "./explanation-schema";

/**
 * Grafico nel tempo DENTRO la scheda di un valore (19/12/2026).
 * Usa solo i punti che `enrichReport` ha già scelto (stesso esame, stessa unità, valori confermati dei referti precedenti)
 * più il numero di questo referto. Nessun giudizio: la fascia è disegnata solo se i valori di riferimento sono uguali in tutti i referti.
 */
export function serieDellaScheda(item: ExplanationItem, storia: HistoryPoint[] | undefined, dataReferto: string | undefined): Series | null {
  if (!storia?.length || !dataReferto) return null;
  const punto = (documentId: string, date: string, valueRaw: string, referenceRaw: string | null): SeriesPoint | null => {
    const n = parseLocaleNumber(valueRaw);
    if (!n.ok) return null;
    return { documentId, documentTitle: "", date, valueRaw, value: n.value, decimals: n.decimals, referenceRaw, position: positionInPrintedRange(n.value, parseReferenceRange(referenceRaw)) };
  };
  const points = [
    ...[...storia].sort((a, b) => a.reportDate.localeCompare(b.reportDate)).map((p) => punto(p.documentId, p.reportDate, p.valueExact, p.referenceExact)),
    punto("questo-referto", dataReferto, item.originalValueExact, item.originalReferenceExact),
  ].filter((p): p is SeriesPoint => p !== null);
  if (points.length < 2) return null;
  const refs = new Set(points.map((p) => (p.referenceRaw ?? "").replace(/\s+/g, " ").trim()));
  const first = points[0];
  const last = points[points.length - 1];
  const unit = item.originalUnitExact ?? "";
  const u = unit ? ` ${unit}` : "";
  const dec = Math.max(first.decimals, last.decimals);
  const diff = last.value - first.value;
  const segno = diff > 0 ? "+" : diff < 0 ? "−" : "";
  const diffTxt = `${segno}${formatItalianNumber(Math.abs(diff), dec)}`;
  return {
    key: `scheda|${item.sourceObservationId}`,
    name: item.nameExact,
    unit,
    points,
    band: refs.size === 1 ? bandOf(last.referenceRaw) : null,
    changeText:
      diff === 0
        ? `Stesso numero il ${fmtDate(first.date)} e in questo referto: ${last.valueRaw}${u}.`
        : `Dal ${fmtDate(first.date)} a questo referto: da ${first.valueRaw} a ${last.valueRaw}${u} (${diffTxt}).`,
    lastStepText: null,
    lastPositionText: "",
    outsideCount: points.filter((p) => p.position === "above-range" || p.position === "below-range").length,
    question: null,
  };
}
