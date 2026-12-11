import { z } from "zod";
import { RevisioneSchema } from "@/content/malattie/schema";
import { BloccoSchema } from "@/content/sonno/schema";

/**
 * Percorso alimentazione (11/12/2026, richiesta di Simone: «educare in un percorso lungo e articolato il pubblico a
 * mangiare e nutrirsi», con la dieta chetogenica e gli altri regimi). Sotto /prevenzione/alimentazione/{argomento}.
 * Due famiglie di pagine:
 * - TAPPA: dodici tappe, una a settimana, ognuna con un piccolo impegno e alcune cose da provare (spuntate sul telefono);
 * - DIETA: una scheda per regime alimentare, con le stesse voci per tutte (che cos'è, cosa dicono le prove, a chi
 *   serve attenzione, come si vive in pratica), così si possono confrontare.
 *
 * Regole del testo (tests/unit/alimentazione.test.ts): niente diete su misura, niente calorie o chili promessi, niente
 * grammi a persona, nessun integratore consigliato; chi ha una malattia o prende farmaci ne parla prima con il medico.
 * Fonti istituzionali, di società scientifiche o di università. Tutto in BOZZA finché un medico (o un dietista
 * insieme al medico) non firma.
 */

export const TAPPE_SLUG = [
  "da-dove-parti",
  "il-piatto",
  "fame-e-sazieta",
  "leggere-l-etichetta",
  "zuccheri-sale-e-cibi-pronti",
  "grassi",
  "proteine",
  "fibre-legumi-e-cereali",
  "bere",
  "spesa-e-cucina",
  "fuori-casa-feste-ed-emozioni",
  "tenere-nel-tempo",
] as const;

export const DIETE_SLUG = [
  "dieta-mediterranea",
  "dieta-dash",
  "dieta-chetogenica",
  "digiuno-intermittente",
  "dieta-low-carb",
  "dieta-vegetariana",
  "dieta-vegana",
  "dieta-flessitariana",
  "dieta-iperproteica",
  "dieta-senza-glutine",
  "dieta-low-fodmap",
  "dieta-paleo",
  "diete-di-moda",
] as const;

export const ALIM_ARGOMENTI = [...TAPPE_SLUG, ...DIETE_SLUG] as const;
export type AlimArgomento = (typeof ALIM_ARGOMENTI)[number];

const bullet = z.string().min(8).max(300);
const fonte = z.object({ ente: z.string().min(2).max(70), titolo: z.string().min(3).max(140), url: z.string().url() }).strict();

/** Quanto sono solide le prove scientifiche, in quattro gradini (le stesse parole in tutte le schede). */
export const PROVE = ["solide", "buone", "limitate", "scarse"] as const;
export const PROVE_TESTO: Record<(typeof PROVE)[number], string> = {
  solide: "Prove solide",
  buone: "Prove buone",
  limitate: "Prove limitate",
  scarse: "Prove scarse",
};

const base = {
  slug: z.enum(ALIM_ARGOMENTI),
  porta: z.string().min(4).max(40),
  icona: z.string().min(2),
  riga: z.string().min(40).max(150),
  seoTitle: z.string().min(20).max(50),
  metaDescription: z.string().min(110).max(160),
  titolo: z.string().min(4).max(48),
  em: z.string().min(4).max(56),
  inBreve: z.array(z.string().min(30).max(240)).length(3),
  sezioni: z
    .array(
      z
        .object({
          id: z.string().regex(/^[a-z0-9-]+$/),
          kicker: z.string().min(3).max(40),
          titolo: z.string().min(4).max(70),
          blocchi: z.array(BloccoSchema).min(1).max(7),
        })
        .strict(),
    )
    .min(2)
    .max(7),
  domande: z.array(bullet).min(2).max(6),
  faq: z.array(z.object({ d: z.string().min(10).max(140), r: z.string().min(40).max(700) }).strict()).max(4),
  correlate: z.array(z.enum(ALIM_ARGOMENTI)).min(2).max(4),
  ricerche: z.array(z.string().min(3).max(60)).min(2).max(14),
  fonti: z.array(fonte).min(2).max(6),
  aggiornato: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  revisione: RevisioneSchema,
};

export const TappaSchema = z
  .object({
    ...base,
    tipo: z.literal("tappa"),
    numero: z.number().int().min(1).max(12),
    /** Il piccolo impegno della settimana. */
    impegno: z.object({ titolo: z.string().min(6).max(70), testo: z.string().min(40).max(320) }).strict(),
    /** Cose da provare: si spuntano sul telefono. */
    prova: z.array(z.string().min(12).max(160)).min(3).max(5),
  })
  .strict();

export const DietaSchema = z
  .object({
    ...base,
    tipo: z.literal("dieta"),
    /** La scheda a colpo d'occhio, uguale per tutte le diete. */
    scheda: z
      .object({
        inUnaRiga: z.string().min(30).max(160),
        prove: z.enum(PROVE),
        perche: z.string().min(40).max(320),
        facile: z.enum(["facile", "media", "impegnativa"]),
        nelPiatto: z.string().min(20).max(200),
        tolti: z.string().min(4).max(200),
        attenzione: z.array(z.string().min(10).max(200)).min(1).max(7),
      })
      .strict(),
  })
  .strict();

export const AlimPaginaSchema = z.discriminatedUnion("tipo", [TappaSchema, DietaSchema]);
export type Tappa = z.infer<typeof TappaSchema>;
export type Dieta = z.infer<typeof DietaSchema>;
export type AlimPagina = Tappa | Dieta;

/** Domini ammessi per le fonti, oltre a quelli delle malattie e del sonno. */
export const ALIM_SOURCE_DOMAINS_EXTRA = ["hsph.harvard.edu", "nhlbi.nih.gov", "fao.org", "epilepsy.org.uk", "bhf.org.uk", "efsa.europa.eu", "crea.gov.it"];

/**
 * Frasi vietate in più nel percorso alimentazione: niente chili promessi, niente calorie o grammi su misura, niente
 * «la dieta giusta per te», niente integratori da prendere, niente giudizi sul corpo di chi legge.
 */
export const ALIM_EXTRA_FORBIDDEN: { regola: string; re: RegExp }[] = [
  { regola: "chili-promessi", re: /\b(perderai|perdi|dimagrisci(rai)?|butti giù)\s+(fino a\s+)?\d+\s?(kg|chili|chilo)/i },
  { regola: "calorie-su-misura", re: /\b(\d{3,4})\s?(kcal|calorie)\s+(al giorno|giornaliere)\b/i },
  { regola: "dieta-per-te", re: /\b(la dieta (giusta|perfetta|ideale) per te|il tuo piano alimentare|la tua dieta personalizzata)\b/i },
  { regola: "integratore-da-prendere", re: /\b(prendi|assumi|aggiungi)\s+(un |una |degli |delle )?(integrator|chetoni esogeni|brucia ?grassi|proteine in polvere)/i },
  { regola: "giudizio-sul-corpo", re: /\b(sei grass[oa]|sei obes[oa]|sei sovrappes[oa]|sei magr[oa])\b/i },
  { regola: "disintossica", re: /\b(disintossica|depura(re)? (il|l')?\s?(fegato|organismo|corpo))/i },
];
