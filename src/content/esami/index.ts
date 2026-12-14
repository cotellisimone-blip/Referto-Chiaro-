import type { EsamiPagina } from "./schema";
import { NON_FACCIO_ESAMI_DA_ANNI, DOPO_I_40_ANNI, DIABETE_O_COLESTEROLO_IN_FAMIGLIA, SEMPRE_STANCO, PRENDO_FARMACI_OGNI_GIORNO } from "./problemi";
import { IL_GIORNO_DEL_PRELIEVO, COME_SI_PRENOTA, QUANTO_COSTANO, DOPO_IL_PRELIEVO, ESAMI_CHE_NON_SERVONO_A_TUTTI, TROPPI_ESAMI_FALSI_ALLARMI } from "./spiegazioni";
import { testoSonno } from "@/content/sonno";

export type { EsamiPagina, EsamiArgomento, EsamiStrumento, SchedaEsame } from "./schema";
export { SCHEDE_ESAMI, getScheda, TAPPI, DIGIUNO_TESTO, PREZZI_AGGIORNATI } from "./schede";

/** Le porte «per situazione», nell'ordine in cui compaiono. */
export const ESAMI_PROBLEMI: EsamiPagina[] = [NON_FACCIO_ESAMI_DA_ANNI, DOPO_I_40_ANNI, DIABETE_O_COLESTEROLO_IN_FAMIGLIA, SEMPRE_STANCO, PRENDO_FARMACI_OGNI_GIORNO];
/** Le pagine per capire: prima, durante, dopo; poi gli esami da non fare a tutti. */
export const ESAMI_SPIEGAZIONI: EsamiPagina[] = [IL_GIORNO_DEL_PRELIEVO, COME_SI_PRENOTA, QUANTO_COSTANO, DOPO_IL_PRELIEVO, ESAMI_CHE_NON_SERVONO_A_TUTTI, TROPPI_ESAMI_FALSI_ALLARMI];
export const ESAMI_PAGINE: EsamiPagina[] = [...ESAMI_PROBLEMI, ...ESAMI_SPIEGAZIONI];

export const ESAMI_BASE = "/prevenzione/esami-di-base";
export const esamiHref = (slug: string) => `${ESAMI_BASE}/${slug}`;

export function getEsamiPagina(slug: string): EsamiPagina | null {
  return ESAMI_PAGINE.find((p) => p.slug === slug) ?? null;
}

/** Tutto il testo di una pagina: per i controlli delle parole e delle frasi vietate. */
export const testoEsami = (p: EsamiPagina) => testoSonno(p as never);

/** Gli strumenti, con la pagina dove vivono. */
export const ESAMI_STRUMENTI_ELENCO = [
  { id: "piano", t: "I tuoi esami di base", d: "Per la tua età e la tua famiglia: gli esami di cui parlare con il medico, lo storico e il foglio da stampare.", ico: "ea-piano", href: `${ESAMI_BASE}#i-tuoi-esami` },
  { id: "prelievo", t: "Prima del prelievo", d: "Scegli gli esami: digiuno, caffè, medicine, sport, urine. Con il promemoria per la sera prima.", ico: "ea-prelievo", href: `${ESAMI_BASE}/il-giorno-del-prelievo#strumento` },
  { id: "screening", t: "Gli screening gratuiti", d: "Quali ti spettano adesso e quali arriveranno, anche per un familiare.", ico: "ea-screening", href: "/prevenzione/calendario" },
] as const;
