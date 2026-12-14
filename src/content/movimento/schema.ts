import { z } from "zod";
import { AutovalutazioneSchema, SonnoPaginaSchema } from "@/content/sonno/schema";

/**
 * Sezione movimento (12/12/2026, «sezione più debole», 20 punti): /prenditi-cura-di-te/movimento/{argomento}. Stessa
 * forma di sonno e stress, con una famiglia in più:
 * - PROBLEMA: si entra dalla propria situazione («parto da zero», «ho poco tempo», «lavoro seduto»…);
 * - CONDIZIONE: muoversi con una malattia o in un momento particolare (pressione alta, diabete, schiena, ginocchio,
 *   cuore, ossa, gravidanza) — sempre con il medico, mai una scheda su misura;
 * - SPIEGAZIONE: perché funziona, quanto è intenso, i passi, la forza, l'equilibrio, prima di cominciare;
 * - PERCORSO: otto settimane su tre livelli, con le spunte.
 *
 * Regole del testo (tests/unit/movimento.test.ts): niente chili o centimetri promessi, niente schede «personalizzate» o
 * «su misura», niente calorie da bruciare, niente diagnosi; ogni pagina che tocca il cuore dice quando fermarsi e
 * chiamare il 112. Tutto in BOZZA finché un medico dello sport o un fisiatra non firma.
 */

export const MOVIMENTO_PROBLEMI_SLUG = ["parto-da-zero", "ho-poco-tempo", "lavoro-seduto", "ho-piu-di-65-anni", "riprendo-dopo-una-pausa", "non-esco-di-casa"] as const;
export const MOVIMENTO_CONDIZIONI_SLUG = [
  "con-la-pressione-alta",
  "con-il-diabete",
  "con-il-mal-di-schiena",
  "con-l-artrosi-del-ginocchio",
  "dopo-un-problema-al-cuore",
  "con-l-osteoporosi",
  "in-gravidanza",
] as const;
export const MOVIMENTO_SPIEGAZIONI_SLUG = ["perche-funziona", "quanto-e-intenso", "quanti-passi-al-giorno", "esercizi-di-forza-a-casa", "equilibrio-e-cadute", "prima-di-cominciare"] as const;

export const MOVIMENTO_ARGOMENTI = [...MOVIMENTO_PROBLEMI_SLUG, "percorso-otto-settimane", ...MOVIMENTO_CONDIZIONI_SLUG, ...MOVIMENTO_SPIEGAZIONI_SLUG] as const;
export type MovimentoArgomento = (typeof MOVIMENTO_ARGOMENTI)[number];

export const MOVIMENTO_AUTOVALUTAZIONI_SLUG = ["autovalutazione-da-dove-parti", "autovalutazione-equilibrio"] as const;
export type MovimentoAutovalutazioneSlug = (typeof MOVIMENTO_AUTOVALUTAZIONI_SLUG)[number];

/** Gli esercizi disegnati (src/components/movimento/esercizi.tsx), da mostrare in fondo a una pagina. */
export const ESERCIZI_ID = ["sedia", "muro", "punte", "ponte", "rematore", "gamba-laterale", "un-piede", "tallone-punta", "marcia"] as const;
export type EsercizioId = (typeof ESERCIZI_ID)[number];

export const MovimentoPaginaSchema = SonnoPaginaSchema.extend({
  slug: z.enum(MOVIMENTO_ARGOMENTI),
  tipo: z.enum(["problema", "condizione", "spiegazione", "percorso"]),
  autovalutazione: z.enum(MOVIMENTO_AUTOVALUTAZIONI_SLUG).optional(),
  correlate: z.array(z.enum(MOVIMENTO_ARGOMENTI)).min(2).max(4),
  /** Esercizi disegnati da mostrare dopo le sezioni. */
  esercizi: z.array(z.enum(ESERCIZI_ID)).min(2).max(9).optional(),
}).strict();
export type MovimentoPagina = z.infer<typeof MovimentoPaginaSchema>;

export const MovimentoAutovalutazioneSchema = AutovalutazioneSchema.extend({ slug: z.enum(MOVIMENTO_AUTOVALUTAZIONI_SLUG) }).strict();
export type MovimentoAutovalutazione = z.input<typeof MovimentoAutovalutazioneSchema>;

/** Domini ammessi per le fonti della sezione movimento, oltre a quelli delle malattie e del sonno. */
export const MOVIMENTO_SOURCE_DOMAINS_EXTRA = ["theros.org.uk", "bhf.org.uk", "ats-brescia.it"];

/** Frasi vietate in più: niente promesse sul corpo, niente schede su misura, niente calorie. */
export const MOVIMENTO_EXTRA_FORBIDDEN: { regola: string; re: RegExp }[] = [
  { regola: "promessa-peso", re: /\b(perdi|perderai|brucia|bruciare|bruci|dimagrisci|dimagrirai|tonifica)\b[^.]{0,30}\b(chili|kg|calorie|grasso|pancia|centimetri)/i },
  { regola: "calorie", re: /\b\d+\s?(kcal|calorie)\b/i },
  { regola: "su-misura", re: /\b(scheda|programma|allenamento|piano)\s+(personalizzat|su misura|creat[oa] per te)/i },
  { regola: "diagnosi-da-test", re: /\b(sei sedentari|sei a rischio di cadut|cadrai|sei fragile|sei fuori forma)/i },
  { regola: "promessa-salute", re: /\b(previeni l'infarto|elimina il mal di schiena|guarisce|addio al dolore|ringiovanisc)/i },
];
