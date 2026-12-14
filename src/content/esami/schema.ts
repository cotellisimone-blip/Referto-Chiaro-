import { z } from "zod";
import { SonnoPaginaSchema } from "@/content/sonno/schema";

/**
 * Sezione «Esami di base» (14/12/2026, sesta «sezione più debole», 20 punti): /prevenzione/esami-di-base/{argomento}.
 * È il passo 2 del percorso in home. Stessa forma di sonno, stress, movimento, screening e Segui un genitore:
 * - PROBLEMA: si entra dalla propria situazione («non faccio esami da anni», «sono sempre stanco»…);
 * - SPIEGAZIONE: gli esami che non servono a tutti, i falsi allarmi, il giorno del prelievo, come si prenota, quanto
 *   costano, che cosa fare dopo.
 * Gli strumenti (il piano esami e «prima del prelievo») restano sul telefono.
 *
 * Regole del testo (tests/unit/esami.test.ts): niente «devi fare» né esami consigliati alla persona, niente valori
 * «normali», niente farmaci da cambiare, prezzi sempre indicativi e datati. Tutto in BOZZA: un medico rivede l'intero
 * sito prima della pubblicazione (Simone, 12/12/2026).
 */

export const ESAMI_PROBLEMI_SLUG = ["non-faccio-esami-da-anni", "dopo-i-40-anni", "diabete-o-colesterolo-in-famiglia", "sempre-stanco", "prendo-farmaci-ogni-giorno"] as const;
export const ESAMI_SPIEGAZIONI_SLUG = ["il-giorno-del-prelievo", "come-si-prenota", "quanto-costano", "dopo-il-prelievo", "esami-che-non-servono-a-tutti", "troppi-esami-falsi-allarmi"] as const;
export const ESAMI_ARGOMENTI = [...ESAMI_PROBLEMI_SLUG, ...ESAMI_SPIEGAZIONI_SLUG] as const;
export type EsamiArgomento = (typeof ESAMI_ARGOMENTI)[number];

/** Gli strumenti (src/components/esami/strumenti.tsx): restano nel telefono (localStorage). */
export const ESAMI_STRUMENTI = ["piano", "prelievo"] as const;
export type EsamiStrumento = (typeof ESAMI_STRUMENTI)[number];

export const EsamiPaginaSchema = SonnoPaginaSchema.omit({ autovalutazione: true })
  .extend({
    slug: z.enum(ESAMI_ARGOMENTI),
    tipo: z.enum(["problema", "spiegazione"]),
    correlate: z.array(z.enum(ESAMI_ARGOMENTI)).min(2).max(4),
    strumento: z.object({ id: z.enum(ESAMI_STRUMENTI), dopo: z.string().regex(/^[a-z0-9-]+$/).optional() }).strict().optional(),
    disegno: z.object({ id: z.enum(["provette", "viaggio", "falsi-allarmi"]), dopo: z.string().regex(/^[a-z0-9-]+$/) }).strict().optional(),
  })
  .strict();
export type EsamiPagina = z.infer<typeof EsamiPaginaSchema>;

/** La scheda di un esame, uguale per tutti (punto 4). */
export const SchedaEsameSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    nome: z.string().min(3).max(40),
    misura: z.string().min(20).max(200),
    perche: z.string().min(30).max(260),
    digiuno: z.enum(["si", "no", "chiedi"]),
    tappo: z.enum(["viola", "rosso", "grigio", "urine"]),
    falsano: z.array(z.string().min(8).max(140)).min(1).max(4),
    ogniQuanto: z.string().min(20).max(220),
    prezzo: z.string().regex(/^(circa |da )?\d+[–-]\d+ €$/),
    guida: z.string().regex(/^\/guide\/[a-z0-9-]+$/),
    gruppo: z.enum(["base", "su-indicazione"]),
  })
  .strict();
export type SchedaEsame = z.infer<typeof SchedaEsameSchema>;

/** Domini ammessi per le fonti della sezione, oltre a quelli delle malattie e del sonno. */
export const ESAMI_SOURCE_DOMAINS_EXTRA = ["labtestsonline.it", "choosingwiselyitaly.org", "slowmedicine.it", "uspreventiveservicestaskforce.org", "fda.gov", "fascicolosanitario.gov.it", "regione.lombardia.it"];

/** Frasi vietate in più (oltre a quelle del sito e delle malattie). */
export const ESAMI_EXTRA_FORBIDDEN: { regola: string; re: RegExp }[] = [
  { regola: "valori-normali", re: /\b(valori? normal[ei]|nella norma|valore giusto|valori giusti)\b/i },
  { regola: "esame-imposto", re: /\b(fai (subito )?(questi|gli) esami|ti servono (questi|gli) esami|hai bisogno di fare)\b/i },
  { regola: "farmaci-fai-da-te", re: /\b(togli|smetti di prendere|salta la pastiglia|dimezza|raddoppia|riduci la dose)\b/i },
  { regola: "prezzo-certo", re: /\bcost(a|ano) (esattamente|sempre)\b/i },
];
