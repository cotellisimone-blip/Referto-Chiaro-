import { z } from "zod";
import { SonnoPaginaSchema } from "@/content/sonno/schema";

/**
 * Sezione screening (12/12/2026, quarta «sezione più debole», 20 punti): /prevenzione/screening/{argomento}. Stessa
 * forma di sonno, stress e movimento, con tre famiglie:
 * - PROBLEMA: si entra dalla propria situazione («mi è arrivata la lettera», «mi hanno richiamato»…);
 * - PROGRAMMA: uno screening per pagina (seno, collo dell'utero, colon retto, prostata, polmone, epatite C), con com'è
 *   l'esame disegnato e i numeri onesti a pallini;
 * - SPIEGAZIONE: vaccino HPV, numeri, miti, situazioni particolari, quando non aspettare, familiarità.
 *
 * Regole del testo (tests/unit/screening.test.ts): niente rischio personale in percentuale, niente «sei sano» o «non
 * hai un tumore», nessun esito letto al posto del medico; età e intervalli solo da fonti verificate (Ministero, ISS,
 * Regioni). Tutto in BOZZA: un medico rivede l'intero sito prima della pubblicazione (Simone, 12/12/2026).
 */

export const SCREENING_PROBLEMI_SLUG = ["mi-e-arrivata-la-lettera", "l-invito-non-arriva", "mi-hanno-richiamato", "un-familiare-ha-avuto-un-tumore", "ho-piu-di-70-anni"] as const;
export const SCREENING_PROGRAMMI_SLUG = ["seno-mammografia", "collo-dell-utero-test-hpv", "colon-retto-sangue-occulto", "prostata-psa", "polmone-tac", "epatite-c"] as const;
export const SCREENING_SPIEGAZIONI_SLUG = ["numeri-onesti", "vaccino-hpv", "miti-e-paure", "situazioni-particolari", "quando-non-aspettare", "esami-da-decidere-col-medico"] as const;

export const SCREENING_ARGOMENTI = [...SCREENING_PROBLEMI_SLUG, ...SCREENING_PROGRAMMI_SLUG, ...SCREENING_SPIEGAZIONI_SLUG] as const;
export type ScreeningArgomento = (typeof SCREENING_ARGOMENTI)[number];

/** I disegni degli esami (src/components/screening/disegni.tsx). */
export const ESAMI_DISEGNO = ["mammografia", "hpv", "fit", "psa", "tac", "hcv"] as const;
export type EsameDisegno = (typeof ESAMI_DISEGNO)[number];

/** Una figura a pallini: su 100 o 1.000 persone, quante in ogni gruppo. Numeri SOLO da una fonte citata. */
export const NumeriSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    titolo: z.string().min(10).max(110),
    su: z.union([z.literal(100), z.literal(1000)]),
    gruppi: z.array(z.object({ n: z.number().int().min(1), etichetta: z.string().min(4).max(90), tono: z.enum(["base", "richiamo", "trovato", "attenzione"]) }).strict()).min(2).max(5),
    nota: z.string().min(30).max(380),
    fonte: z.object({ ente: z.string().min(2).max(70), url: z.string().url() }).strict(),
  })
  .strict();
export type Numeri = z.infer<typeof NumeriSchema>;

export const ScreeningPaginaSchema = SonnoPaginaSchema.extend({
  slug: z.enum(SCREENING_ARGOMENTI),
  tipo: z.enum(["problema", "programma", "spiegazione"]),
  /** Tutte le pagine possono proporre lo strumento «Che cosa mi spetta». */
  autovalutazione: z.literal("che-cosa-mi-spetta").optional(),
  correlate: z.array(z.enum(SCREENING_ARGOMENTI)).min(2).max(4),
  esame: z.enum(ESAMI_DISEGNO).optional(),
  numeri: z.array(NumeriSchema).min(1).max(2).optional(),
}).strict();
export type ScreeningPagina = z.infer<typeof ScreeningPaginaSchema>;

/** Domini ammessi per le fonti della sezione screening, oltre a quelli delle malattie e del sonno. */
export const SCREENING_SOURCE_DOMAINS_EXTRA = [
  "osservatorionazionalescreening.it",
  "regione.lombardia.it",
  "regione.piemonte.it",
  "regione.lazio.it",
  "regione.emilia-romagna.it",
  "gov.uk",
  "consilium.europa.eu",
  "europa.eu",
  "programmarisp.it",
];

/** Frasi vietate in più: niente rischio personale, niente rassicurazioni assolute, nessun esito letto da noi. */
export const SCREENING_EXTRA_FORBIDDEN: { regola: string; re: RegExp }[] = [
  { regola: "rischio-personale", re: /\b(il tuo rischio (è|e') (del|di)|hai (un|il) \d+\s?%|tu hai (un|il) rischio)/i },
  { regola: "rassicurazione-assoluta", re: /\b(sei san[oa]|non hai (un|il) tumore|non hai niente|puoi stare tranquill|esclude (il|ogni) tumore)/i },
  { regola: "allarme", re: /(\bhai (un|il) tumore|(^|[\s,.;:«])è (sicuramente )?un tumore|\bsignifica che hai)/i },
  { regola: "salta-lo-screening", re: /\b(non serve (fare )?lo screening|puoi saltare)/i },
];
