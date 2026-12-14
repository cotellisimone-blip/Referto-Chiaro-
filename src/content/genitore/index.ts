import type { GenitorePagina } from "./schema";
import { VIVE_DA_SOLO, ABITA_LONTANO, DOPO_UN_RICOVERO, PRENDE_MOLTE_MEDICINE, COMINCIA_A_DIMENTICARE, NON_VUOLE_FARSI_AIUTARE, SONO_STANCO_IO } from "./problemi";
import { LE_CARTE_E_I_DIRITTI, LA_LEGGE_SUL_CAREGIVER, ASSISTENZA_A_CASA, CADUTE_IN_CASA, BUSTA_PER_IL_PRONTO_SOCCORSO } from "./spiegazioni";
import { testoSonno } from "@/content/sonno";

export type { GenitorePagina, GenitoreArgomento, GenitoreStrumento } from "./schema";

/** Le sette porte «per situazione», nell'ordine in cui compaiono. */
export const GENITORE_PROBLEMI: GenitorePagina[] = [VIVE_DA_SOLO, ABITA_LONTANO, DOPO_UN_RICOVERO, PRENDE_MOLTE_MEDICINE, COMINCIA_A_DIMENTICARE, NON_VUOLE_FARSI_AIUTARE, SONO_STANCO_IO];
/** Le pagine per capire. */
export const GENITORE_SPIEGAZIONI: GenitorePagina[] = [LE_CARTE_E_I_DIRITTI, LA_LEGGE_SUL_CAREGIVER, ASSISTENZA_A_CASA, CADUTE_IN_CASA, BUSTA_PER_IL_PRONTO_SOCCORSO];
export const GENITORE_PAGINE: GenitorePagina[] = [...GENITORE_PROBLEMI, ...GENITORE_SPIEGAZIONI];

export const GENITORE_BASE = "/famiglia/segui-un-genitore";
export const genitoreHref = (slug: string) => `${GENITORE_BASE}/${slug}`;

export function getGenitorePagina(slug: string): GenitorePagina | null {
  return GENITORE_PAGINE.find((p) => p.slug === slug) ?? null;
}

/** Tutto il testo di una pagina: per i controlli delle parole e delle frasi vietate. */
export const testoGenitore = (p: GenitorePagina) => testoSonno(p as never);

/** Gli strumenti, con la pagina dove vivono: per l'hub e per i collegamenti. */
export const GENITORE_STRUMENTI_ELENCO = [
  { id: "medicine", t: "Il foglio delle medicine", d: "Nome, a che serve, quando, chi l'ha prescritta. Si stampa.", ico: "ge-medicine", href: `${GENITORE_BASE}/prende-molte-medicine#strumento` },
  { id: "busta", t: "La busta per il pronto soccorso", d: "Un foglio con medicine, allergie e contatti, da tenere vicino alla porta.", ico: "ge-busta", href: `${GENITORE_BASE}/busta-per-il-pronto-soccorso#strumento` },
  { id: "dimissione", t: "Dopo un ricovero", d: "La lista dei primi giorni a casa, da spuntare.", ico: "ge-ricovero", href: `${GENITORE_BASE}/dopo-un-ricovero#strumento` },
  { id: "calendario", t: "Il calendario del genitore", d: "Visite, esami, screening, ricette: in fila, con il promemoria.", ico: "ge-calendario", href: `${GENITORE_BASE}/abita-lontano#strumento` },
  { id: "casa", t: "La casa sicura", d: "Ingresso, bagno, cucina, camera: una lista da spuntare.", ico: "ge-cadute", href: `${GENITORE_BASE}/cadute-in-casa#strumento` },
  { id: "stanchezza", t: "Come stai tu?", d: "Sette domande per chi assiste, per fermarsi un momento.", ico: "ge-stanco", href: `${GENITORE_BASE}/sono-stanco-io#strumento` },
] as const;
