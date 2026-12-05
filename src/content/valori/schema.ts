import { z } from "zod";

/**
 * Pagine per valore (5/12/2026, punto 3 dei «20 punti per vendere e trattenere»): una pagina per ogni ricerca del tipo
 * «TSH alto» o «ferritina bassa». La gente cerca il valore che legge sul foglio, non «come leggere un referto».
 *
 * Una pagina per valore NON dice che cosa significa il valore di una persona: spiega in generale che cosa vuol dire
 * trovarsi sopra o sotto l'intervallo stampato dal laboratorio, quali fattori il medico considera più spesso (anche
 * quelli banali, come il digiuno o un'influenza), quali esami legge insieme, quando non aspettare e che cosa chiedere.
 * Niente diagnosi, terapie, dosi, «normale/anormale». Le regole le controlla tests/unit/valori.test.ts.
 *
 * Bozza finché un medico identificato non la rivede (src/content/revisione-medica.ts): fuori da Google fino ad allora.
 */
const para = z.string().min(40).max(700);
const bullet = z.string().min(8).max(220);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const ValoreSchema = z
  .object({
    slug,
    /** La guida dell'esame già presente nel sito (src/content/guides). */
    guida: slug,
    direzione: z.enum(["alto", "basso"]),
    /** Come lo scrive la gente: «TSH alto», «Ferritina bassa». */
    nome: z.string().min(5).max(40),
    /** Titolo per Google, senza il nome del sito: con « · Cura Privata» deve stare in 65 caratteri. */
    seoTitle: z.string().min(20).max(50),
    metaDescription: z.string().min(110).max(160),
    /** La risposta breve in cima alla pagina: 35-75 parole, quella che Google e gli assistenti AI citano. */
    risposta: z.string().min(200).max(520),
    /** Che cosa vuol dire, in generale, trovarsi sopra o sotto l'intervallo. */
    cheCosaVuolDire: z.array(para).min(1).max(3),
    /** Fattori e situazioni che il medico considera più spesso: prima i più comuni e innocui. */
    cause: z.array(bullet).min(4).max(9),
    /** Gli esami che il medico legge spesso insieme (slug di guide esistenti). */
    insieme: z.array(z.object({ guida: slug, perche: z.string().min(15).max(160) })).min(1).max(5),
    /** Quando non aspettare il prossimo controllo. */
    quandoNonAspettare: z.array(bullet).min(2).max(5),
    domande: z.array(bullet).min(3).max(6),
    faq: z.array(z.object({ q: z.string().min(10).max(140), a: z.string().min(40).max(600) })).min(2).max(4),
    /** Frasi che la gente scrive davvero (ricerca del sito). */
    ricerche: z.array(z.string().min(3).max(60)).min(2).max(10),
    aggiornato: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  })
  .strict();

export type Valore = z.infer<typeof ValoreSchema>;
