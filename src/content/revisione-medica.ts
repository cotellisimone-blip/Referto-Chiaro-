/**
 * Chi rivede i contenuti medici (5/12/2026, punto 2 dei «20 punti per vendere e trattenere»).
 *
 * Sui temi di salute Google mette in alto le pagine che mostrano un esperto vero, con nome, qualifica e data di
 * revisione. Finché nessun medico ha riletto le guide, il glossario e le pagine per valore, quelle pagine restano
 * bozze, lo dicono in cima e restano fuori da Google (vedi src/lib/seo.ts).
 *
 * Configurazione (solo con un medico vero, che ha riletto il quaderno di revisione e ha firmato):
 *   REVISORE_MEDICO="Dott.ssa Nome Cognome|Medico di medicina generale|Ordine dei Medici di Brescia n. 1234"
 *   REVISIONE_CONTENUTI="2027-01-15"     (giorno in cui ha finito di rileggere)
 *
 * Una pagina conta come rivista SOLO se il suo testo non è cambiato dopo quella data (aggiornato ≤ data della
 * revisione): se qualcuno la modifica dopo, torna bozza da sola, finché il medico non la rilegge e la data non avanza.
 * La revisione vale un anno: dopo, le pagine tornano bozze finché non c'è una nuova data.
 */

type Env = Record<string, string | undefined>;

export interface RevisoreMedico {
  nome: string;
  qualifica: string;
  /** Ordine dei medici e numero di iscrizione. */
  ordine: string;
}

export interface Revisione {
  revisore: RevisoreMedico;
  /** Giorno della revisione, AAAA-MM-GG. */
  data: string;
  /** Prossima revisione prevista, AAAA-MM-GG (un anno dopo). */
  prossima: string;
}

const DATA = /^\d{4}-\d{2}-\d{2}$/;

export function revisoreMedico(env: Env = process.env): RevisoreMedico | null {
  const [nome, qualifica, ordine] = (env.REVISORE_MEDICO ?? "").split("|").map((x) => x.trim());
  if (!nome || nome.length < 5 || !qualifica || qualifica.length < 5 || !ordine || ordine.length < 5) return null;
  return { nome: nome.slice(0, 80), qualifica: qualifica.slice(0, 80), ordine: ordine.slice(0, 120) };
}

/** La revisione generale dei contenuti, se c'è un revisore e una data valida non oltre oggi e non scaduta. */
/**
 * `oggi` è facoltativo: le pagine sono statiche e Next.js non permette di leggere l'orologio mentre le prepara. Senza
 * `oggi` si controllano solo i dati; la scadenza di un anno la controllano le prove (`revisioneScaduta`) e il
 * pannello Configurazione.
 */
export function revisioneContenuti(env: Env = process.env, oggi?: Date): Revisione | null {
  const revisore = revisoreMedico(env);
  const data = env.REVISIONE_CONTENUTI?.trim() ?? "";
  if (!revisore || !DATA.test(data)) return null;
  const d = new Date(`${data}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  const p = new Date(d);
  p.setUTCFullYear(p.getUTCFullYear() + 1);
  if (oggi && (d.getTime() > oggi.getTime() || p.getTime() < oggi.getTime())) return null;
  return { revisore, data, prossima: p.toISOString().slice(0, 10) };
}

/** true se c'è una revisione configurata ma è scaduta (più di un anno) o con una data futura. */
export function revisioneScaduta(env: Env = process.env, oggi = new Date()): boolean {
  return revisioneContenuti(env) !== null && revisioneContenuti(env, oggi) === null;
}

/** La revisione che vale per una pagina aggiornata il giorno `aggiornato`, o null se la pagina è ancora bozza. */
export function revisioneDi(aggiornato: string, env: Env = process.env, oggi?: Date): Revisione | null {
  const r = revisioneContenuti(env, oggi);
  if (!r || !DATA.test(aggiornato)) return null;
  return aggiornato <= r.data ? r : null;
}

export function dataItaliana(d: string): string {
  return new Date(`${d}T12:00:00Z`).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Dati strutturati della revisione: solo con un medico vero (nessun revisore inventato). */
export function revisioneLd(r: Revisione | null) {
  if (!r) return {};
  return {
    lastReviewed: r.data,
    reviewedBy: { "@type": "Person", name: r.revisore.nome, jobTitle: r.revisore.qualifica, description: r.revisore.ordine },
  };
}
