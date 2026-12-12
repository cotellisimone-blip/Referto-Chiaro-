import { fold, icsEscape } from "@/domain/famiglia/promemoria";

/**
 * Gli strumenti della sezione «Segui un genitore» (12/12/2026, punti 4, 5, 6, 11, 14, 16): la parte che non dipende
 * dal browser, per poterla provare. Tutto resta sul telefono (localStorage), niente viaggia verso di noi.
 * Nessuno strumento valuta la salute del genitore: mettono in ordine quello che la famiglia sa già.
 */

export const CHIAVI_GENITORE = {
  medicine: "cp-genitore-medicine",
  busta: "cp-genitore-busta",
  dimissione: "cp-genitore-dimissione",
  calendario: "cp-genitore-calendario",
  casa: "cp-genitore-casa",
  stanchezza: "cp-genitore-stanchezza",
} as const;

/* ------------------------------------------------------------------ Foglio delle medicine */

export const MOMENTI = [
  { id: "mattina", t: "Mattina" },
  { id: "pranzo", t: "Pranzo" },
  { id: "sera", t: "Sera" },
  { id: "notte", t: "Prima di dormire" },
] as const;
export type Momento = (typeof MOMENTI)[number]["id"];

export interface Medicina {
  id: string;
  nome: string;
  aCheServe: string;
  momenti: Momento[];
  /** Altro orario o modo, a parole («a giorni alterni», «al bisogno»). */
  quando: string;
  chi: string;
}

export interface FoglioMedicine {
  perChi: string;
  aggiornato: string | null;
  medicine: Medicina[];
}
export const FOGLIO_VUOTO = (): FoglioMedicine => ({ perChi: "", aggiornato: null, medicine: [] });

export const pulisci = (s: string, max = 80) => s.replace(/\s+/g, " ").trim().slice(0, max);

/** Una medicina è valida se ha un nome e almeno un'indicazione su quando si prende. */
export function medicinaValida(m: Pick<Medicina, "nome" | "momenti" | "quando">): boolean {
  return pulisci(m.nome).length >= 2 && (m.momenti.length > 0 || pulisci(m.quando).length >= 2);
}

/** Come si legge «quando» in una riga del foglio stampato. */
export function quandoTesto(m: Pick<Medicina, "momenti" | "quando">): string {
  const parti = MOMENTI.filter((x) => m.momenti.includes(x.id)).map((x) => x.t.toLowerCase());
  const extra = pulisci(m.quando);
  return [parti.join(", "), extra].filter(Boolean).join("; ") || "da chiarire con il medico";
}

/** Le medicine raggruppate per momento della giornata, per il portapillole. */
export function perMomento(medicine: Medicina[]): { momento: Momento; t: string; nomi: string[] }[] {
  return MOMENTI.map((x) => ({ momento: x.id, t: x.t, nomi: medicine.filter((m) => m.momenti.includes(x.id)).map((m) => pulisci(m.nome)) })).filter((g) => g.nomi.length);
}

/* ------------------------------------------------------------------ Busta per il pronto soccorso */

export interface Busta {
  nome: string;
  nascita: string;
  medico: string;
  telMedico: string;
  contatti: { nome: string; tel: string }[];
  allergie: string;
  malattie: string;
  dove: string;
  note: string;
  aggiornato: string | null;
}
export const BUSTA_VUOTA = (): Busta => ({ nome: "", nascita: "", medico: "", telMedico: "", contatti: [{ nome: "", tel: "" }, { nome: "", tel: "" }], allergie: "", malattie: "", dove: "", note: "", aggiornato: null });

/** Che cosa manca di importante nella busta: le voci che in un'emergenza servono per prime. */
export function bustaMancanze(b: Busta, medicine: number): string[] {
  const m: string[] = [];
  if (!pulisci(b.nome)) m.push("il nome");
  if (!b.contatti.some((c) => pulisci(c.tel).replace(/\D/g, "").length >= 6)) m.push("almeno un numero di un familiare");
  if (!pulisci(b.allergie)) m.push("le allergie (anche «nessuna nota»)");
  if (medicine === 0) m.push("le medicine (dal foglio delle medicine)");
  if (!pulisci(b.medico)) m.push("il medico di famiglia");
  return m;
}

/* ------------------------------------------------------------------ Liste da spuntare */

export interface VoceLista {
  id: string;
  t: string;
  gruppo: string;
}

/** Dopo un ricovero: i primi giorni a casa (punto 6). Fonti: NHS, lettere di dimissione. */
export const DIMISSIONE_VOCI: VoceLista[] = [
  { id: "lettera-letta", gruppo: "Le carte", t: "Abbiamo letto la lettera di dimissione e ne abbiamo una copia o una foto" },
  { id: "lettera-medico", gruppo: "Le carte", t: "La lettera è arrivata al medico di famiglia" },
  { id: "lettera-busta", gruppo: "Le carte", t: "Una copia è nella busta per il pronto soccorso" },
  { id: "med-confronto", gruppo: "Le medicine", t: "Abbiamo confrontato le medicine della lettera con le scatole che ha in casa" },
  { id: "med-foglio", gruppo: "Le medicine", t: "Il foglio delle medicine è aggiornato" },
  { id: "med-ricette", gruppo: "Le medicine", t: "Ha le ricette e le medicine nuove per i prossimi giorni" },
  { id: "ctrl-prenotati", gruppo: "I controlli", t: "Sappiamo quali controlli sono già prenotati" },
  { id: "ctrl-da-prenotare", gruppo: "I controlli", t: "Abbiamo prenotato quelli da prenotare, e sono nel calendario" },
  { id: "casa-percorso", gruppo: "A casa", t: "Il percorso tra letto e bagno è libero e illuminato" },
  { id: "casa-ausili", gruppo: "A casa", t: "Ha gli ausili che servono (deambulatore, maniglioni, sedia per la doccia)" },
  { id: "casa-aiuto", gruppo: "A casa", t: "Sappiamo chi passa nei primi giorni, e quando" },
  { id: "casa-cibo", gruppo: "A casa", t: "In casa c'è da mangiare e da bere per qualche giorno" },
  { id: "segnali", gruppo: "I segnali", t: "Sappiamo quali segnali devono farci richiamare il medico o il 112" },
];

/** La casa sicura, stanza per stanza (punto 11): i numeri sono gli stessi del disegno. */
export const CASA_STANZE = [
  { n: 1, id: "ingresso", t: "Ingresso e scale" },
  { n: 2, id: "bagno", t: "Bagno" },
  { n: 3, id: "cucina", t: "Cucina" },
  { n: 4, id: "camera", t: "Camera" },
  { n: 0, id: "tutta", t: "In tutta la casa" },
] as const;

export const CASA_VOCI: VoceLista[] = [
  { id: "corrimano", gruppo: "ingresso", t: "Corrimano saldo sulle scale, meglio da tutti e due i lati" },
  { id: "luce-scale", gruppo: "ingresso", t: "Luce buona sulle scale, con l'interruttore in cima e in fondo" },
  { id: "gradini-liberi", gruppo: "ingresso", t: "Niente oggetti sui gradini e davanti alla porta" },
  { id: "maniglione-doccia", gruppo: "bagno", t: "Maniglione nella doccia o vicino alla vasca" },
  { id: "maniglione-wc", gruppo: "bagno", t: "Maniglione o rialzo vicino al water" },
  { id: "antiscivolo", gruppo: "bagno", t: "Tappetino antiscivolo nella doccia e fuori" },
  { id: "altezza-mano", gruppo: "cucina", t: "Le cose di ogni giorno ad altezza di mano, senza sgabelli" },
  { id: "pavimento", gruppo: "cucina", t: "Pavimento asciutto, niente cera scivolosa" },
  { id: "sedia", gruppo: "cucina", t: "Una sedia stabile per lavorare seduti" },
  { id: "luce-letto", gruppo: "camera", t: "Una luce da accendere prima di alzarsi dal letto" },
  { id: "luce-notte", gruppo: "camera", t: "Una luce notturna sul percorso verso il bagno" },
  { id: "letto", gruppo: "camera", t: "Il letto all'altezza giusta: seduto, i piedi toccano terra" },
  { id: "tappeti", gruppo: "tutta", t: "Tappeti tolti o fissati con l'antiscivolo" },
  { id: "fili", gruppo: "tutta", t: "Fili e prolunghe lungo i muri, non in mezzo" },
  { id: "telefono", gruppo: "tutta", t: "Un telefono raggiungibile anche da terra, o il telesoccorso" },
  { id: "scarpe", gruppo: "tutta", t: "Scarpe chiuse con la suola che non scivola, non ciabatte aperte" },
];

export function avanzamento(voci: VoceLista[], fatte: string[]): { fatte: number; tot: number } {
  const ids = new Set(voci.map((v) => v.id));
  return { fatte: new Set(fatte.filter((f) => ids.has(f))).size, tot: voci.length };
}

/* ------------------------------------------------------------------ Calendario del genitore */

export const TIPI_APPUNTAMENTO = [
  { id: "visita", t: "Visita" },
  { id: "esame", t: "Esame" },
  { id: "screening", t: "Screening" },
  { id: "ricetta", t: "Rinnovo ricetta" },
  { id: "piano", t: "Piano terapeutico" },
  { id: "altro", t: "Altro" },
] as const;
export type TipoAppuntamento = (typeof TIPI_APPUNTAMENTO)[number]["id"];

export interface Appuntamento {
  id: string;
  data: string;
  ora: string;
  tipo: TipoAppuntamento;
  cosa: string;
  chi: string;
}

export const dataValida = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));
export const oraValida = (s: string) => s === "" || /^([01]\d|2[0-3]):[0-5]\d$/.test(s);

/** In ordine di data; quelli passati da più di `giorni` giorni escono dall'elenco. */
export function ordina(app: Appuntamento[], oggi: string, giorni = 7): { prossimi: Appuntamento[]; passati: Appuntamento[] } {
  const ok = app.filter((a) => dataValida(a.data)).sort((a, b) => (a.data + a.ora).localeCompare(b.data + b.ora));
  const soglia = new Date(`${oggi}T00:00:00Z`);
  soglia.setUTCDate(soglia.getUTCDate() - giorni);
  const s = soglia.toISOString().slice(0, 10);
  return { prossimi: ok.filter((a) => a.data >= oggi), passati: ok.filter((a) => a.data < oggi && a.data >= s) };
}

export function giorniA(data: string, oggi: string): number {
  return Math.round((Date.parse(`${data}T00:00:00Z`) - Date.parse(`${oggi}T00:00:00Z`)) / 86_400_000);
}

/** Il file per il calendario del telefono. Discreto: solo «Appuntamento» e il nome scelto, niente dettagli sanitari. */
export function buildGenitoreIcs(app: Appuntamento[], perChi: string, discreto = true, stamp = new Date()): string {
  const dtstamp = stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cura Privata//Segui un genitore//IT", "CALSCALE:GREGORIAN"];
  const chi = pulisci(perChi, 24);
  app.forEach((a, i) => {
    if (!dataValida(a.data) || !oraValida(a.ora)) return;
    const tipo = TIPI_APPUNTAMENTO.find((t) => t.id === a.tipo)?.t ?? "Appuntamento";
    const titolo = discreto ? `Appuntamento${chi ? ` (${chi})` : ""}` : `${tipo}: ${pulisci(a.cosa, 60)}${chi ? ` (${chi})` : ""}`;
    const d = a.data.replace(/-/g, "");
    const start = a.ora ? `DTSTART:${d}T${a.ora.replace(":", "")}00` : `DTSTART;VALUE=DATE:${d}`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:genitore-${i}-${d}@cura-privata`,
      `DTSTAMP:${dtstamp}`,
      start,
      `SUMMARY:${icsEscape(titolo)}`,
      `DESCRIPTION:${icsEscape("Dal calendario del genitore di Cura Privata.")}`,
      "BEGIN:VALARM",
      `TRIGGER:${a.tipo === "ricetta" || a.tipo === "piano" ? "-P7D" : "-P1D"}`,
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape(titolo)}`,
      "END:VALARM",
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

/* ------------------------------------------------------------------ Come stai tu? (stanchezza di chi assiste) */

/**
 * Sette domande SCRITTE DA NOI sui temi che le associazioni di chi assiste (Mind, NHS) indicano come segnali di
 * stanchezza. Non ricopiano questionari validati (come la Zarit Burden Interview, protetta) e non danno un punteggio
 * ufficiale: orientano e propongono un passo. Nessuna fascia dice che cosa ha la persona.
 */
export const STANCHEZZA_DOMANDE = [
  "Ti capita di sentirti stanco anche dopo aver dormito?",
  "Ti senti in colpa quando fai qualcosa per te?",
  "Hai la sensazione di non avere più tempo per le persone e le cose che ti piacciono?",
  "Ti senti solo nel prenderti cura di tuo padre o di tua madre?",
  "Ti capita di perdere la pazienza più di quanto vorresti?",
  "La tua salute ne ha risentito: ti ammali di più, rimandi i tuoi controlli?",
  "Ti sembra che questa situazione non finirà mai?",
] as const;

export const STANCHEZZA_RISPOSTE = [
  { v: 0, t: "Quasi mai" },
  { v: 1, t: "A volte" },
  { v: 2, t: "Spesso" },
  { v: 3, t: "Quasi sempre" },
] as const;

export type FasciaStanchezza = "leggera" | "media" | "pesante";

export function fasciaStanchezza(risposte: (number | null)[]): { fascia: FasciaStanchezza; somma: number } | null {
  if (risposte.length !== STANCHEZZA_DOMANDE.length || risposte.some((r) => r === null || r < 0 || r > 3)) return null;
  const somma = (risposte as number[]).reduce((s, r) => s + r, 0);
  return { somma, fascia: somma <= 6 ? "leggera" : somma <= 13 ? "media" : "pesante" };
}

export const FASCE_STANCHEZZA: Record<FasciaStanchezza, { titolo: string; testo: string }> = {
  leggera: { titolo: "Per ora il peso sembra sostenibile", testo: "Bene così. Tieni d'occhio i segnali, e continua a proteggere un po' di tempo per te: è quello che rende possibile andare avanti." },
  media: { titolo: "Il peso si sente", testo: "Molte risposte dicono che la fatica c'è. È un buon momento per dividere i compiti in famiglia, informarti sui servizi di sollievo e prenderti una pausa vera, anche piccola, questa settimana." },
  pesante: { titolo: "Stai portando molto, forse troppo", testo: "Le tue risposte dicono che la fatica è tanta. Parlane con il tuo medico di famiglia, per te: non sei tenuto a farcela da solo. Chiedi aiuto ai servizi sociali del Comune e alle persone vicine." },
};
