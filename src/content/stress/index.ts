import type { StressPagina, StressAutovalutazione } from "./schema";
import { NON_RIESCO_A_STACCARE, PENSO_TROPPO_LA_SERA, ASPETTARE_UN_REFERTO, MI_OCCUPO_DI_UN_FAMILIARE, TENSIONE_NEL_CORPO, SEMPRE_STANCO_E_SVUOTATO } from "./problemi";
import { STRESS_ANSIA_BURNOUT, COSA_SUCCEDE_NEL_CORPO, INTEGRATORI_CONTRO_LO_STRESS, QUANDO_CHIEDERE_AIUTO } from "./spiegazioni";
import { PERCORSO_STRESS } from "./percorso";
import { AUTOVALUTAZIONI_STRESS } from "./autovalutazioni";
import { testoAutovalutazione, testoSonno } from "@/content/sonno";

export type { StressPagina, StressAutovalutazione, StressArgomento } from "./schema";
export { AUTOVALUTAZIONI_STRESS } from "./autovalutazioni";
export { GESTI_STRESS, GESTI_SETTIMANA_1_TITOLO, GESTI_SETTIMANA_2_TITOLO, type Gesto } from "./percorso";

/** Le porte «per problema», nell'ordine in cui compaiono. */
export const STRESS_PROBLEMI: StressPagina[] = [NON_RIESCO_A_STACCARE, PENSO_TROPPO_LA_SERA, ASPETTARE_UN_REFERTO, MI_OCCUPO_DI_UN_FAMILIARE, TENSIONE_NEL_CORPO, SEMPRE_STANCO_E_SVUOTATO];
/** Le pagine per capire, nell'ordine di lettura. */
export const STRESS_SPIEGAZIONI: StressPagina[] = [STRESS_ANSIA_BURNOUT, COSA_SUCCEDE_NEL_CORPO, INTEGRATORI_CONTRO_LO_STRESS, QUANDO_CHIEDERE_AIUTO];
export const STRESS_PERCORSO = PERCORSO_STRESS;

export const STRESS_PAGINE: StressPagina[] = [...STRESS_PROBLEMI, PERCORSO_STRESS, ...STRESS_SPIEGAZIONI];

/** 11/12/2026: lo stress è un'area di «Prenditi cura di te» (passo 5), con le sue pagine come il sonno. */
export const STRESS_BASE = "/prenditi-cura-di-te/stress";
export const stressHref = (slug: string) => `${STRESS_BASE}/${slug}`;

export function getStressPagina(slug: string): StressPagina | null {
  return STRESS_PAGINE.find((p) => p.slug === slug) ?? null;
}
export function getStressAutovalutazione(slug: string): StressAutovalutazione | null {
  return AUTOVALUTAZIONI_STRESS.find((a) => a.slug === slug) ?? null;
}

/** Tutti gli argomenti della sezione (pagine e autovalutazioni): rotte, mappa del sito e controlli. */
export const STRESS_TUTTI: string[] = [...STRESS_PAGINE.map((p) => p.slug), ...AUTOVALUTAZIONI_STRESS.map((a) => a.slug)];

/** Il testo leggibile: stesse funzioni della sezione sonno (la forma è la stessa). */
export const testoStress = (p: StressPagina) => testoSonno(p as never);
export const testoAutovalutazioneStress = (a: StressAutovalutazione) => testoAutovalutazione(a as never);
