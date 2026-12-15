import { SCHEDE_ESAMI, DIGIUNO_TESTO } from "@/content/esami";
import type { ExplanationItem } from "./explanation-schema";

/**
 * 15/12/2026 (sezione «Capisci» rifatta, revisione dell'esperto di lettura dei referti).
 * Che cosa mostrare accanto e dopo i valori, con testi FISSI scritti una volta e uguali per tutti:
 * - le unità di misura dette a parole (al tocco sull'unità);
 * - il prossimo prelievo: digiuno e che cosa può falsare l'esame, scelti dal NOME degli esami presenti, mai dal valore;
 * - le domande in più, uguali per ogni referto;
 * - «Quando non aspettare», sempre uguale.
 * Niente di questo è scritto dall'AI e niente dipende da dove cade il numero: è informazione generale, non un consiglio
 * personalizzato (confine pratico indicato dall'esperto: art. 348 c.p., MDR regola 11 e MDCG 2019-11).
 */

const UNITA: { re: RegExp; testo: string }[] = [
  { re: /^mg\/dl$/i, testo: "milligrammi in un decilitro (un decimo di litro) di sangue" },
  { re: /^g\/dl$/i, testo: "grammi in un decilitro (un decimo di litro) di sangue" },
  { re: /^ng\/ml$/i, testo: "nanogrammi (miliardesimi di grammo) in un millilitro" },
  { re: /^ng\/dl$/i, testo: "nanogrammi (miliardesimi di grammo) in un decilitro" },
  { re: /^pg\/ml$/i, testo: "picogrammi (millesimi di nanogrammo) in un millilitro" },
  { re: /^(µ|u|micro)ui\/ml$|^(µ|u|m)u\/ml$|^mui\/l$|^mu\/l$/i, testo: "unità internazionali per volume: si misura l'effetto della sostanza, non il suo peso" },
  { re: /^u\/l$|^ui\/l$/i, testo: "unità per litro: misura quanto lavora un enzima" },
  { re: /^mmol\/l$/i, testo: "millimoli per litro: un modo di contare le molecole invece di pesarle" },
  { re: /^µmol\/l$|^umol\/l$/i, testo: "micromoli per litro: un modo di contare le molecole invece di pesarle" },
  { re: /^meq\/l$/i, testo: "milliequivalenti per litro: si usa per i sali del sangue, come sodio e potassio" },
  { re: /^x?\s?10\^?3\/(µ|u)l$|^10\^3\/(µ|u)l$|^\/mm3$|^\/(µ|u)l$/i, testo: "migliaia di cellule in un microlitro (una gocciolina) di sangue" },
  { re: /^x?\s?10\^?6\/(µ|u)l$/i, testo: "milioni di cellule in un microlitro (una gocciolina) di sangue" },
  { re: /^fl$/i, testo: "femtolitri: la grandezza media di una cellula del sangue" },
  { re: /^pg$/i, testo: "picogrammi: il peso medio di una sostanza dentro una cellula" },
  { re: /^%$/i, testo: "per cento: una parte su cento" },
  { re: /^mm\/h$|^mm\/1h$/i, testo: "millimetri in un'ora: quanto scendono i globuli rossi in una provetta" },
  { re: /^mg\/l$/i, testo: "milligrammi in un litro" },
  { re: /^ml\/min(\/1[,.]73\s?m2)?$/i, testo: "millilitri al minuto: quanto liquido filtrano i reni in un minuto" },
];

export function spiegaUnita(unit: string | null | undefined): string | null {
  const u = (unit ?? "").replace(/\s+/g, "").replace(/μ/g, "µ");
  if (!u) return null;
  return UNITA.find((x) => x.re.test(u))?.testo ?? null;
}

/** Ordine di prova: la glicata prima dell'emocromo («Emoglobina glicata» contiene «emoglobina»). */
const RICONOSCI: { id: string; re: RegExp }[] = [
  { id: "glicata", re: /glicata|hba1c/i },
  { id: "glicemia", re: /glicemia|glucosio/i },
  { id: "lipidi", re: /colesterolo|trigliceridi|\bhdl\b|\bldl\b/i },
  { id: "creatinina", re: /creatinin|egfr|filtrato/i },
  { id: "transaminasi", re: /transaminas|\balt\b|\bast\b|\bgpt\b|\bgot\b/i },
  { id: "tsh", re: /\btsh\b|tireotrop/i },
  { id: "ferritina", re: /ferritina/i },
  { id: "vitamina-d", re: /vitamina\s*d|25[\s-]?oh/i },
  { id: "psa", re: /\bpsa\b/i },
  { id: "urine", re: /urine/i },
  { id: "emocromo", re: /emoglobina|globuli|piastrine|ematocrito|emocromo|leucociti|eritrociti|\bmcv\b/i },
];

export interface PrelievoRiga {
  id: string;
  nome: string;
  digiuno: string;
  falsano: string[];
}

/** Il prossimo prelievo: per ogni gruppo di esami presente nel referto, digiuno e che cosa può falsare il numero. */
export function prossimoPrelievo(items: Pick<ExplanationItem, "nameExact">[]): PrelievoRiga[] {
  const ids: string[] = [];
  for (const it of items) {
    const hit = RICONOSCI.find((r) => r.re.test(it.nameExact));
    if (hit && !ids.includes(hit.id)) ids.push(hit.id);
  }
  return ids
    .map((id) => SCHEDE_ESAMI.find((s) => s.id === id))
    .filter((s): s is (typeof SCHEDE_ESAMI)[number] => Boolean(s))
    .map((s) => ({ id: s.id, nome: s.nome, digiuno: DIGIUNO_TESTO[s.digiuno], falsano: s.falsano.slice(0, 2) }));
}

/** Domande in più, uguali per ogni referto: aiutano la visita senza dire niente sul valore. */
export const DOMANDE_IN_PIU = [
  "Questi valori di riferimento valgono anche per la mia età e il mio sesso?",
  "Le medicine o gli integratori che prendo possono cambiare questi numeri?",
  "Serve ripetere qualche esame? Se sì, quando, e devo prepararmi in qualche modo?",
] as const;

/** «Quando non aspettare»: sempre uguale, in cima al report e nella pagina del servizio. */
export const QUANDO_NON_ASPETTARE = {
  titolo: "Quando non aspettare",
  testo: "Se adesso stai male, per esempio con dolore al petto, fiato corto, debolezza improvvisa o confusione, chiama il 112. Questo servizio non è per le urgenze.",
} as const;

/** «E adesso?»: i passi dopo la lettura, uguali per tutti. */
export const E_ADESSO = [
  { t: "Porta il foglio al medico", d: "Al medico di famiglia o allo specialista che ha chiesto gli esami: stampato o sul telefono." },
  { t: "Se ripetere un esame lo decide il medico", d: "Quando te lo dice, segna la data nel tuo spazio: ti mandiamo un promemoria." },
  { t: "Tienilo nel tuo spazio", d: "Al prossimo referto vedi lo stesso esame in fila con questo, sullo stesso grafico." },
] as const;
