import { DIARI, type DiarioSlug } from "@/domain/diari/catalogo";
import type { VoceDiario } from "@/domain/diari/voci";
import { positionText, type Series, type Timeline } from "./nel-tempo";
import { SELF_ID } from "./persone";
import { daysBetween, type Promemoria } from "./promemoria";

/**
 * «La tua salute in una pagina» (19/12/2026, Simone: «fai tutto come hai detto», punto 5: lo spazio personale più vivo).
 * Mette insieme, per una persona della famiglia, quello che oggi è sparso in quattro pagine: i numeri degli esami
 * (ultimo valore e confronto con il referto prima), le prossime date, i diari degli ultimi giorni e i referti che non
 * hanno ancora una data per essere rifatti.
 *
 * Regole che restano quelle del sito:
 * - non diciamo MAI quando rifare un esame: proponiamo solo di segnare la data che ha detto il medico;
 * - nessun giudizio sui numeri: «dentro/sopra/sotto l'intervallo stampato» è la posizione rispetto al foglio del
 *   laboratorio, e il confronto con il referto prima è un fatto («più alto», «più basso»), non un «meglio/peggio».
 */

export interface EsameQuadro {
  key: string;
  name: string;
  unit: string;
  last: { valueRaw: string; date: string; documentId: string; documentTitle: string };
  /** «più alto del referto prima», «più basso…», «uguale…», oppure null se c'è un solo referto. */
  versoPrima: "su" | "giu" | "uguale" | null;
  posizione: string;
  fuori: boolean;
  /** Valori per il mini grafico (dal più vecchio). */
  valori: number[];
}

export interface RefertoSenzaData {
  documentId: string;
  title: string;
  date: string;
}

export interface DiarioQuadro {
  slug: DiarioSlug;
  nome: string;
  ultimi7: number;
  ultima: string;
}

export interface Quadro {
  esami: EsameQuadro[];
  /** Esami con il valore fuori dall'intervallo stampato nell'ultimo referto: in cima, senza colori d'allarme. */
  fuoriCount: number;
  prossimi: Promemoria[];
  passati: number;
  senzaData: RefertoSenzaData[];
  diari: DiarioQuadro[];
  referti: number;
  ultimoReferto: string | null;
}

const del = (p: Promemoria, persona: string) => (p.profileId ?? SELF_ID) === persona;

function versoPrima(s: Series): EsameQuadro["versoPrima"] {
  if (s.points.length < 2) return null;
  const a = s.points[s.points.length - 2].value;
  const b = s.points[s.points.length - 1].value;
  return b > a ? "su" : b < a ? "giu" : "uguale";
}

export const VERSO_TESTO: Record<"su" | "giu" | "uguale", string> = {
  su: "più alto del referto prima",
  giu: "più basso del referto prima",
  uguale: "uguale al referto prima",
};

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();

export function buildQuadro(input: {
  persona: string;
  timeline: Timeline;
  promemoria: Promemoria[];
  voci: VoceDiario[];
  today: string;
}): Quadro {
  const { persona, timeline, today } = input;
  const all = [...timeline.series, ...timeline.single];
  const esami: EsameQuadro[] = all
    .filter((s) => s.points.length > 0)
    .map((s) => {
      const last = s.points[s.points.length - 1];
      return {
        key: s.key,
        name: s.name,
        unit: s.unit,
        last: { valueRaw: last.valueRaw, date: last.date, documentId: last.documentId, documentTitle: last.documentTitle },
        versoPrima: versoPrima(s),
        posizione: positionText(last.position),
        fuori: last.position === "above-range" || last.position === "below-range",
        valori: s.points.map((p) => p.value),
      };
    })
    // Prima quelli fuori dall'intervallo stampato, poi i più recenti, poi in ordine alfabetico.
    .sort((a, b) => Number(b.fuori) - Number(a.fuori) || b.last.date.localeCompare(a.last.date) || a.name.localeCompare(b.name, "it"));

  const aperti = input.promemoria.filter((p) => !p.doneAt && del(p, persona));
  const prossimi = aperti.filter((p) => daysBetween(today, p.dueDate) >= 0).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const passati = aperti.length - prossimi.length;

  // Un referto per titolo: il più recente. «Ha una data» se un promemoria aperto di tipo controllo ne cita il titolo.
  const perTitolo = new Map<string, RefertoSenzaData>();
  for (const s of all)
    for (const p of s.points) {
      const k = norm(p.documentTitle);
      const old = perTitolo.get(k);
      if (!old || old.date < p.date) perTitolo.set(k, { documentId: p.documentId, title: p.documentTitle, date: p.date });
    }
  const controlli = aperti.filter((p) => p.kind === "controllo").map((p) => norm(p.title));
  const senzaData = [...perTitolo.entries()]
    .filter(([k]) => !controlli.some((t) => t.includes(k)))
    .map(([, v]) => v)
    .sort((a, b) => b.date.localeCompare(a.date));

  const mie = input.voci.filter((v) => (v.profileId ?? SELF_ID) === persona);
  const diari: DiarioQuadro[] = DIARI.flatMap((d) => {
    const v = mie.filter((x) => x.diario === d.slug);
    if (!v.length) return [];
    const ultima = v.reduce((m, x) => (x.at > m ? x.at : m), v[0].at);
    const ultimi7 = v.filter((x) => {
      const n = daysBetween(x.at.slice(0, 10), today);
      return n >= 0 && n < 7;
    }).length;
    return [{ slug: d.slug, nome: d.nome, ultimi7, ultima }];
  }).sort((a, b) => b.ultima.localeCompare(a.ultima));

  return {
    esami,
    fuoriCount: esami.filter((e) => e.fuori).length,
    prossimi,
    passati,
    senzaData,
    diari,
    referti: timeline.documentCount,
    ultimoReferto: timeline.span?.to ?? null,
  };
}
