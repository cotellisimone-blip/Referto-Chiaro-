import type { MovimentoPagina, MovimentoAutovalutazione } from "./schema";
import { PARTO_DA_ZERO, HO_POCO_TEMPO, LAVORO_SEDUTO, HO_PIU_DI_65_ANNI, RIPRENDO_DOPO_UNA_PAUSA, NON_ESCO_DI_CASA } from "./problemi";
import { CON_LA_PRESSIONE_ALTA, CON_IL_DIABETE, CON_IL_MAL_DI_SCHIENA, CON_L_ARTROSI_DEL_GINOCCHIO, DOPO_UN_PROBLEMA_AL_CUORE, CON_L_OSTEOPOROSI, IN_GRAVIDANZA } from "./condizioni";
import { PERCHE_FUNZIONA, QUANTO_E_INTENSO, QUANTI_PASSI_AL_GIORNO, ESERCIZI_DI_FORZA_A_CASA, EQUILIBRIO_E_CADUTE, PRIMA_DI_COMINCIARE } from "./spiegazioni";
import { PERCORSO_MOVIMENTO } from "./percorso";
import { AUTOVALUTAZIONI_MOVIMENTO } from "./autovalutazioni";
import { testoAutovalutazione, testoSonno } from "@/content/sonno";

export type { MovimentoPagina, MovimentoAutovalutazione, MovimentoArgomento, EsercizioId } from "./schema";
export { AUTOVALUTAZIONI_MOVIMENTO, FASCIA_LIVELLO } from "./autovalutazioni";
export { LIVELLI, type Livello, type LivelloId, type SettimanaPercorso } from "./percorso";

/** Le porte «per situazione», nell'ordine in cui compaiono. */
export const MOVIMENTO_PROBLEMI: MovimentoPagina[] = [PARTO_DA_ZERO, HO_POCO_TEMPO, LAVORO_SEDUTO, HO_PIU_DI_65_ANNI, RIPRENDO_DOPO_UNA_PAUSA, NON_ESCO_DI_CASA];
/** «Movimento con…»: le condizioni. */
export const MOVIMENTO_CONDIZIONI: MovimentoPagina[] = [CON_LA_PRESSIONE_ALTA, CON_IL_DIABETE, CON_IL_MAL_DI_SCHIENA, CON_L_ARTROSI_DEL_GINOCCHIO, DOPO_UN_PROBLEMA_AL_CUORE, CON_L_OSTEOPOROSI, IN_GRAVIDANZA];
/** Le pagine per capire, nell'ordine di lettura. */
export const MOVIMENTO_SPIEGAZIONI: MovimentoPagina[] = [PERCHE_FUNZIONA, QUANTO_E_INTENSO, QUANTI_PASSI_AL_GIORNO, ESERCIZI_DI_FORZA_A_CASA, EQUILIBRIO_E_CADUTE, PRIMA_DI_COMINCIARE];
export const MOVIMENTO_PERCORSO = PERCORSO_MOVIMENTO;

export const MOVIMENTO_PAGINE: MovimentoPagina[] = [...MOVIMENTO_PROBLEMI, PERCORSO_MOVIMENTO, ...MOVIMENTO_CONDIZIONI, ...MOVIMENTO_SPIEGAZIONI];

export const MOVIMENTO_BASE = "/prenditi-cura-di-te/movimento";
export const movimentoHref = (slug: string) => `${MOVIMENTO_BASE}/${slug}`;

export function getMovimentoPagina(slug: string): MovimentoPagina | null {
  return MOVIMENTO_PAGINE.find((p) => p.slug === slug) ?? null;
}
export function getMovimentoAutovalutazione(slug: string): MovimentoAutovalutazione | null {
  return AUTOVALUTAZIONI_MOVIMENTO.find((a) => a.slug === slug) ?? null;
}

/** Tutti gli argomenti della sezione (pagine e autovalutazioni): rotte, mappa del sito e controlli. */
export const MOVIMENTO_TUTTI: string[] = [...MOVIMENTO_PAGINE.map((p) => p.slug), ...AUTOVALUTAZIONI_MOVIMENTO.map((a) => a.slug)];

export const testoMovimento = (p: MovimentoPagina) => testoSonno(p as never);
export const testoAutovalutazioneMovimento = (a: MovimentoAutovalutazione) => testoAutovalutazione(a as never);
