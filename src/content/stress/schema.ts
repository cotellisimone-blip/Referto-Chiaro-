import { z } from "zod";
import { AutovalutazioneSchema, SonnoPaginaSchema } from "@/content/sonno/schema";

/**
 * Sezione stress (11/12/2026, «sezione più debole», 20 punti): /prenditi-cura-di-te/stress/{argomento}. Stessa forma
 * della sezione sonno, che ha già convinto: si entra da quello che si vive (PROBLEMA), un PERCORSO di due settimane
 * (autovalutazione → un gesto e il diario ogni sera → foglio per il medico) e le pagine per capire (SPIEGAZIONE).
 *
 * Regole del testo (tests/unit/stress.test.ts): niente diagnosi sulla persona («hai l'ansia», «sei in burnout»), niente
 * terapie, farmaci o dosi, niente integratori consigliati; i numeri di aiuto sempre in vista. Tutto in BOZZA finché uno
 * psicologo o uno psichiatra non firma.
 */

export const STRESS_ARGOMENTI = [
  // Problemi
  "non-riesco-a-staccare",
  "penso-troppo-la-sera",
  "aspettare-un-referto",
  "mi-occupo-di-un-familiare",
  "tensione-nel-corpo",
  "sempre-stanco-e-svuotato",
  // Percorso
  "percorso-due-settimane",
  // Spiegazioni
  "stress-ansia-burnout",
  "cosa-succede-nel-corpo",
  "integratori-contro-lo-stress",
  "quando-chiedere-aiuto",
] as const;
export type StressArgomento = (typeof STRESS_ARGOMENTI)[number];

export const STRESS_AUTOVALUTAZIONI_SLUG = ["autovalutazione-stress", "autovalutazione-lavoro"] as const;
export type StressAutovalutazioneSlug = (typeof STRESS_AUTOVALUTAZIONI_SLUG)[number];

export const StressPaginaSchema = SonnoPaginaSchema.extend({
  slug: z.enum(STRESS_ARGOMENTI),
  autovalutazione: z.enum(STRESS_AUTOVALUTAZIONI_SLUG).optional(),
  correlate: z.array(z.enum(STRESS_ARGOMENTI)).min(2).max(4),
}).strict();
export type StressPagina = z.infer<typeof StressPaginaSchema>;

export const StressAutovalutazioneSchema = AutovalutazioneSchema.extend({ slug: z.enum(STRESS_AUTOVALUTAZIONI_SLUG) }).strict();
export type StressAutovalutazione = z.input<typeof StressAutovalutazioneSchema>;

/** Domini ammessi per le fonti della sezione stress, oltre a quelli delle malattie e del sonno. */
export const STRESS_SOURCE_DOMAINS_EXTRA = ["nhsinform.scot", "ods.od.nih.gov", "inps.it", "telefonoamico.it", "regione.lombardia.it", "efsa.europa.eu", "food.ec.europa.eu", "ec.europa.eu"];

/** Frasi vietate in più: niente diagnosi dal questionario, niente integratori o farmaci consigliati. */
export const STRESS_EXTRA_FORBIDDEN: { regola: string; re: RegExp }[] = [
  { regola: "diagnosi-da-test", re: /\b(hai l'ansia|hai un disturbo|sei in burnout|hai il burnout|sei depress|hai la depressione|sei ansios)/i },
  { regola: "prendi-integratore", re: /\b(prendi|assumi|prova)\s+(la |il |un |una |l')?(ashwagandha|rodiola|magnesio|melatonina|valeriana|passiflora|ansiolitic|benzodiazepin|integrator)/i },
  { regola: "promessa", re: /\b(elimina lo stress|addio (allo )?stress|stress zero|sconfiggi lo stress)\b/i },
];
