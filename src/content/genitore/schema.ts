import { z } from "zod";
import { SonnoPaginaSchema } from "@/content/sonno/schema";

/**
 * Sezione «Segui un genitore» (12/12/2026, quinta «sezione più debole», 20 punti): /famiglia/segui-un-genitore/{argomento}.
 * Stessa forma di sonno, stress, movimento e screening, con due famiglie:
 * - PROBLEMA: si entra dalla situazione del genitore o di chi lo segue («vive da solo», «è appena uscito
 *   dall'ospedale», «sono stanco io»…);
 * - SPIEGAZIONE: le carte e i diritti, la legge sul caregiver, l'assistenza a casa, le cadute, la busta per il pronto
 *   soccorso.
 * Alcune pagine portano uno STRUMENTO che resta sul telefono (foglio delle medicine, busta, dopo il ricovero,
 * calendario, casa sicura, stanchezza di chi cura) e un DISEGNO.
 *
 * Regole del testo (tests/unit/genitore.test.ts): niente diagnosi sul genitore («ha la demenza»), niente consigli su
 * farmaci da togliere o cambiare, niente importi o requisiti promessi («ti spetta»), niente contributi della legge sul
 * caregiver dati per certi. Tutto in BOZZA: un medico rivede l'intero sito prima della pubblicazione (Simone, 12/12/2026).
 */

export const GENITORE_PROBLEMI_SLUG = ["vive-da-solo", "abita-lontano", "dopo-un-ricovero", "prende-molte-medicine", "comincia-a-dimenticare", "non-vuole-farsi-aiutare", "sono-stanco-io"] as const;
export const GENITORE_SPIEGAZIONI_SLUG = ["le-carte-e-i-diritti", "la-legge-sul-caregiver", "assistenza-a-casa", "cadute-in-casa", "busta-per-il-pronto-soccorso"] as const;
export const GENITORE_ARGOMENTI = [...GENITORE_PROBLEMI_SLUG, ...GENITORE_SPIEGAZIONI_SLUG] as const;
export type GenitoreArgomento = (typeof GENITORE_ARGOMENTI)[number];

/** Gli strumenti (src/components/genitore/strumenti.tsx): tutti restano nel telefono (localStorage). */
export const GENITORE_STRUMENTI = ["medicine", "busta", "dimissione", "calendario", "casa", "stanchezza"] as const;
export type GenitoreStrumento = (typeof GENITORE_STRUMENTI)[number];

export const GenitorePaginaSchema = SonnoPaginaSchema.omit({ autovalutazione: true })
  .extend({
    slug: z.enum(GENITORE_ARGOMENTI),
    tipo: z.enum(["problema", "spiegazione"]),
    correlate: z.array(z.enum(GENITORE_ARGOMENTI)).min(2).max(4),
    /** Lo strumento della pagina, mostrato dopo la sezione indicata (o dopo la prima). */
    strumento: z.object({ id: z.enum(GENITORE_STRUMENTI), dopo: z.string().regex(/^[a-z0-9-]+$/).optional() }).strict().optional(),
    /** Il disegno della pagina, dopo la sezione indicata. */
    disegno: z.object({ id: z.enum(["casa", "busta"]), dopo: z.string().regex(/^[a-z0-9-]+$/) }).strict().optional(),
  })
  .strict();
export type GenitorePagina = z.infer<typeof GenitorePaginaSchema>;

/** Domini ammessi per le fonti della sezione, oltre a quelli delle malattie, del sonno e dello stress. */
export const GENITORE_SOURCE_DOMAINS_EXTRA = ["inps.it", "giustizia.it", "camera.it", "senato.it", "ansa.it", "regione.lombardia.it", "regione.toscana.it", "ats-brianza.it", "ats-brescia.it", "mind.org.uk", "aifa.gov.it", "gov.uk"];

/** Frasi vietate in più. */
export const GENITORE_EXTRA_FORBIDDEN: { regola: string; re: RegExp }[] = [
  { regola: "diagnosi-sul-genitore", re: /\b(ha (la|l')? ?(demenza|alzheimer)|è demente|sta perdendo la testa|è (sicuramente )?depress)/i },
  { regola: "farmaci-fai-da-te", re: /\b(togli|sospendi|smetti di dargli|dimezza|raddoppia|aumenta la dose|riduci la dose)\b/i },
  { regola: "diritto-promesso", re: /\b(ti spetta(no)? (di sicuro|sicuramente)|hai diritto (sicuramente|di sicuro)|riceverai \d+|ottieni sicuramente)/i },
  { regola: "contributo-certo", re: /\b(400 euro (al mese )?(ti|vi) spetta|il contributo (è|e') già|prendi 400)/i },
];
