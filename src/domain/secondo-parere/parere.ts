/**
 * Il parere scritto ha sempre la stessa forma, in cinque parti (6/12/2026): chi lo legge sa dove trovare che cosa,
 * e lo specialista non dimentica i limiti di un parere sui documenti. Il testo intero firmato (cases.answer) è la
 * composizione delle cinque parti; l'impronta SHA-256 lega testo, caso, medico e momento della firma.
 */
export interface Parere {
  domanda: string;
  documenti: string;
  valutazione: string;
  perIlTuoMedico: string;
  limiti: string;
}

export const PARTI: readonly { key: keyof Parere; titolo: string; aiuto: string; min: number; max: number }[] = [
  { key: "domanda", titolo: "La tua domanda", aiuto: "La domanda del paziente, riformulata in una o due frasi.", min: 20, max: 800 },
  { key: "documenti", titolo: "I documenti che ho letto", aiuto: "Elenco dei documenti esaminati, con la data.", min: 10, max: 1500 },
  { key: "valutazione", titolo: "Che cosa ne penso", aiuto: "La valutazione dello specialista, in parole semplici.", min: 80, max: 5000 },
  { key: "perIlTuoMedico", titolo: "Che cosa chiedere al tuo medico", aiuto: "Le domande e i punti da discutere con chi ti segue.", min: 20, max: 1500 },
  { key: "limiti", titolo: "I limiti di questo parere", aiuto: "Che cosa un parere sui documenti non può dire.", min: 20, max: 1000 },
];

export const LIMITI_DEFAULT =
  "Questo parere si basa solo sui documenti che mi hai mandato e su quello che mi hai scritto: non è una visita, non è una diagnosi e non sostituisce chi ti segue. Le decisioni restano tue e del tuo medico.";

/** Controlla le cinque parti: ognuna presente e dentro i limiti. Restituisce l'elenco delle parti da sistemare. */
export function partiDaSistemare(p: Partial<Record<keyof Parere, unknown>>): (keyof Parere)[] {
  return PARTI.filter((x) => {
    const v = typeof p[x.key] === "string" ? (p[x.key] as string).trim() : "";
    return v.length < x.min || v.length > x.max;
  }).map((x) => x.key);
}

export function normalizza(p: Parere): Parere {
  return {
    domanda: p.domanda.trim(),
    documenti: p.documenti.trim(),
    valutazione: p.valutazione.trim(),
    perIlTuoMedico: p.perIlTuoMedico.trim(),
    limiti: p.limiti.trim(),
  };
}

/** Il testo intero, come viene firmato e come compare nel PDF. */
export function testoParere(p: Parere): string {
  return PARTI.map((x) => `${x.titolo}\n${p[x.key].trim()}`).join("\n\n");
}

/** Il racconto guidato del paziente. */
export interface Racconto {
  detto: string;
  proposto: string;
  farmaci: string;
  domande: string[];
}

export const RACCONTO_LIMITI = { detto: [10, 1500], proposto: [0, 1200], farmaci: [0, 600], domanda: [8, 400], domandeMax: 3 } as const;

export function raccontoValido(r: Partial<Racconto>): boolean {
  const detto = (r.detto ?? "").trim();
  const domande = (r.domande ?? []).map((d) => d.trim()).filter(Boolean);
  return (
    detto.length >= RACCONTO_LIMITI.detto[0] &&
    detto.length <= RACCONTO_LIMITI.detto[1] &&
    (r.proposto ?? "").length <= RACCONTO_LIMITI.proposto[1] &&
    (r.farmaci ?? "").length <= RACCONTO_LIMITI.farmaci[1] &&
    domande.length >= 1 &&
    domande.length <= RACCONTO_LIMITI.domandeMax &&
    domande.every((d) => d.length >= RACCONTO_LIMITI.domanda[0] && d.length <= RACCONTO_LIMITI.domanda[1])
  );
}

/** Il quesito in una riga (colonna `question` del caso), dalla prima domanda. */
export function quesito(r: Racconto): string {
  return r.domande.map((d) => d.trim()).filter(Boolean)[0] ?? r.detto.slice(0, 200);
}
