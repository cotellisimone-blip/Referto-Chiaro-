import type { AlimPagina, Dieta, Tappa } from "./schema";
import type { Blocco } from "@/content/sonno/schema";
import { TAPPE } from "./tappe";
import { DIETE } from "./diete";

export type { AlimPagina, Dieta, Tappa } from "./schema";
export { TAPPE } from "./tappe";
export { DIETE } from "./diete";
export { PROVE_TESTO } from "./schema";

/** 11/12/2026: il percorso vive sotto la pagina dell'alimentazione di Prevenzione. */
export const ALIM_BASE = "/prevenzione/alimentazione";
export const alimHref = (slug: string) => `${ALIM_BASE}/${slug}`;

export const ALIM_PAGINE: AlimPagina[] = [...TAPPE, ...DIETE];

export function getAlimPagina(slug: string): AlimPagina | null {
  return ALIM_PAGINE.find((p) => p.slug === slug) ?? null;
}
export const isTappa = (p: AlimPagina): p is Tappa => p.tipo === "tappa";
export const isDieta = (p: AlimPagina): p is Dieta => p.tipo === "dieta";

/** Chiave del telefono dove restano le tappe e le prove spuntate. */
export const ALIM_MEMORIA = "cp-alimentazione-percorso";

function testoBlocco(b: Blocco): string[] {
  if ("p" in b) return [b.p];
  if ("punti" in b) return b.punti;
  if ("tabella" in b) return [...b.tabella.colonne, ...b.tabella.righe.flat(), b.nota ?? ""];
  if ("riquadro" in b) return [b.riquadro.titolo, b.riquadro.testo];
  if ("vai" in b) return [b.vai.titolo, b.vai.testo];
  return [];
}

/** Tutto il testo leggibile di una pagina: per i controlli di linguaggio e per contare le parole. */
export function testoAlim(p: AlimPagina): string {
  const extra =
    p.tipo === "tappa"
      ? [p.impegno.titolo, p.impegno.testo, ...p.prova]
      : [p.scheda.inUnaRiga, p.scheda.perche, p.scheda.nelPiatto, p.scheda.tolti, ...p.scheda.attenzione];
  return [
    p.riga,
    p.metaDescription,
    p.titolo,
    p.em,
    ...p.inBreve,
    ...extra,
    ...p.sezioni.flatMap((s) => [s.titolo, ...s.blocchi.flatMap(testoBlocco)]),
    ...p.domande,
    ...p.faq.flatMap((f) => [f.d, f.r]),
  ].join("\n");
}
