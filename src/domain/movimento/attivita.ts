/**
 * «Che cosa conta» (12/12/2026, sezione movimento, punto 14): le attività di tutti i giorni con la loro intensità
 * abituale, secondo le tabelle dei MET usate dall'OMS e dai CDC (leggera sotto 3 MET, moderata 3–6, intensa oltre 6),
 * dette in parole. L'intensità vera dipende da come la si fa: il test del parlare resta la guida.
 *
 * Conto della settimana: un minuto intenso vale due minuti moderati; i minuti leggeri non entrano nei 150 (ma tolgono
 * tempo seduti, ed è scritto in pagina).
 */

export type Intensita = "leggera" | "moderata" | "intensa";

export interface Attivita {
  id: string;
  nome: string;
  /** Come la si fa perché abbia quell'intensità. */
  esempio: string;
  intensita: Intensita;
  /** Gruppo, per l'elenco a schede. */
  gruppo: "cammino" | "sport" | "casa" | "forza";
  /** Allena anche i muscoli o l'equilibrio (conta per i giorni di forza o di equilibrio). */
  forza?: boolean;
  equilibrio?: boolean;
}

export const ATTIVITA: Attivita[] = [
  { id: "cammino-lento", nome: "Camminare piano", esempio: "passeggiare, guardare le vetrine", intensita: "leggera", gruppo: "cammino" },
  { id: "cammino-svelto", nome: "Camminare a passo svelto", esempio: "come quando sei in ritardo, ma parli ancora", intensita: "moderata", gruppo: "cammino" },
  { id: "salita", nome: "Camminare in salita o fare le scale", esempio: "una salita decisa, più piani di scale", intensita: "intensa", gruppo: "cammino" },
  { id: "nordic", nome: "Nordic walking", esempio: "con i bastoncini, a passo svelto", intensita: "moderata", gruppo: "cammino" },
  { id: "corsa", nome: "Corsa", esempio: "anche leggera", intensita: "intensa", gruppo: "sport" },
  { id: "bici-piano", nome: "Bicicletta in piano", esempio: "senza fretta, anche da camera", intensita: "moderata", gruppo: "sport" },
  { id: "bici-salita", nome: "Bicicletta veloce o in salita", esempio: "quando parli a fatica", intensita: "intensa", gruppo: "sport" },
  { id: "nuoto", nome: "Nuoto tranquillo", esempio: "vasche a ritmo costante", intensita: "moderata", gruppo: "sport" },
  { id: "acquagym", nome: "Acquagym", esempio: "ginnastica in acqua", intensita: "moderata", gruppo: "sport" },
  { id: "ballo", nome: "Ballo", esempio: "liscio, latino, in salotto", intensita: "moderata", gruppo: "sport" },
  { id: "tennis", nome: "Tennis o padel", esempio: "in doppio è più leggero", intensita: "intensa", gruppo: "sport" },
  { id: "tai-chi", nome: "Tai chi o yoga dolce", esempio: "movimenti lenti e controllati", intensita: "leggera", gruppo: "forza", equilibrio: true },
  { id: "ginnastica", nome: "Ginnastica dolce o AFA", esempio: "un corso di gruppo", intensita: "moderata", gruppo: "forza", forza: true, equilibrio: true },
  { id: "esercizi-forza", nome: "Esercizi di forza", esempio: "sedia, muro, elastico, pesi", intensita: "moderata", gruppo: "forza", forza: true },
  { id: "equilibrio", nome: "Esercizi di equilibrio", esempio: "su un piede, tallone-punta", intensita: "leggera", gruppo: "forza", equilibrio: true },
  { id: "giardino", nome: "Giardinaggio e orto", esempio: "vangare, rastrellare, tagliare l'erba", intensita: "moderata", gruppo: "casa", forza: true },
  { id: "pulizie", nome: "Pulizie con energia", esempio: "pavimenti, finestre, tappeti", intensita: "moderata", gruppo: "casa" },
  { id: "spesa", nome: "Portare la spesa a piedi", esempio: "borse pesanti, anche sulle scale", intensita: "moderata", gruppo: "casa", forza: true },
  { id: "bambini", nome: "Giocare con bambini o nipoti", esempio: "correre al parco, rincorrersi", intensita: "moderata", gruppo: "casa" },
  { id: "faccende", nome: "Faccende leggere", esempio: "cucinare, stirare, riordinare", intensita: "leggera", gruppo: "casa" },
];

export const INTENSITA_NOME: Record<Intensita, string> = { leggera: "Leggera", moderata: "Moderata", intensa: "Intensa" };

export function getAttivita(id: string): Attivita | null {
  return ATTIVITA.find((a) => a.id === id) ?? null;
}

/** I minuti che entrano nel conto della settimana: intensi doppi, leggeri fuori. */
export function minutiEquivalenti(intensita: Intensita, minuti: number): number {
  if (!Number.isFinite(minuti) || minuti <= 0) return 0;
  return intensita === "intensa" ? minuti * 2 : intensita === "moderata" ? minuti : 0;
}

/** Il livello della fatica (0–10) detto in parole, come la tabella della pagina «quanto è intenso». */
export function fatica(n: number): { intensita: Intensita | "riposo" | "massimo"; parole: string } {
  if (n <= 2) return { intensita: "riposo", parole: "Riposo o quasi: respiro tranquillo." };
  if (n <= 4) return { intensita: "leggera", parole: "Leggera: respiri un po' di più, potresti cantare." };
  if (n <= 6) return { intensita: "moderata", parole: "Moderata: ti scaldi, parli in frasi intere ma non canti." };
  if (n <= 8) return { intensita: "intensa", parole: "Intensa: riesci a dire solo poche parole alla volta." };
  return { intensita: "massimo", parole: "Al massimo: non riesci a parlare. Non serve arrivarci." };
}
