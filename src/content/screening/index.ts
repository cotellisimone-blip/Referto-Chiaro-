import type { ScreeningPagina } from "./schema";
import { MI_E_ARRIVATA_LA_LETTERA, L_INVITO_NON_ARRIVA, MI_HANNO_RICHIAMATO, UN_FAMILIARE_HA_AVUTO_UN_TUMORE, HO_PIU_DI_70_ANNI } from "./problemi";
import { SENO_MAMMOGRAFIA, COLLO_DELL_UTERO_TEST_HPV, COLON_RETTO_SANGUE_OCCULTO, PROSTATA_PSA, POLMONE_TAC, EPATITE_C } from "./programmi";
import { NUMERI_ONESTI, VACCINO_HPV, MITI_E_PAURE, SITUAZIONI_PARTICOLARI, QUANDO_NON_ASPETTARE, ESAMI_DA_DECIDERE_COL_MEDICO } from "./spiegazioni";
import { testoSonno } from "@/content/sonno";

export type { ScreeningPagina, ScreeningArgomento, Numeri, EsameDisegno } from "./schema";
export { NUMERI_TUTTI } from "./numeri";

/** Le porte «per situazione», nell'ordine in cui compaiono. */
export const SCREENING_PROBLEMI: ScreeningPagina[] = [MI_E_ARRIVATA_LA_LETTERA, L_INVITO_NON_ARRIVA, MI_HANNO_RICHIAMATO, UN_FAMILIARE_HA_AVUTO_UN_TUMORE, HO_PIU_DI_70_ANNI];
/** Un programma per pagina. */
export const SCREENING_PROGRAMMI: ScreeningPagina[] = [SENO_MAMMOGRAFIA, COLLO_DELL_UTERO_TEST_HPV, COLON_RETTO_SANGUE_OCCULTO, PROSTATA_PSA, POLMONE_TAC, EPATITE_C];
/** Le pagine per capire. */
export const SCREENING_SPIEGAZIONI: ScreeningPagina[] = [NUMERI_ONESTI, VACCINO_HPV, MITI_E_PAURE, SITUAZIONI_PARTICOLARI, QUANDO_NON_ASPETTARE, ESAMI_DA_DECIDERE_COL_MEDICO];

export const SCREENING_PAGINE: ScreeningPagina[] = [...SCREENING_PROBLEMI, ...SCREENING_PROGRAMMI, ...SCREENING_SPIEGAZIONI];

export const SCREENING_BASE = "/prevenzione/screening";
export const screeningHref = (slug: string) => `${SCREENING_BASE}/${slug}`;

export function getScreeningPagina(slug: string): ScreeningPagina | null {
  return SCREENING_PAGINE.find((p) => p.slug === slug) ?? null;
}

/** Tutto il testo di una pagina, figure a pallini comprese: per i controlli delle parole e delle frasi vietate. */
export const testoScreening = (p: ScreeningPagina) =>
  [testoSonno(p as never), ...(p.numeri ?? []).flatMap((n) => [n.titolo, n.nota, ...n.gruppi.map((g) => g.etichetta)])].join("\n");
