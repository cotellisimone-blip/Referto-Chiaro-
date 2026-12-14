import { fold, icsEscape } from "@/domain/famiglia/promemoria";

/**
 * Strumenti della sezione «Esami di base» (14/12/2026). Tutto resta sul telefono (localStorage).
 *
 * 1. IL PIANO: anno di nascita, sesso e qualche risposta facoltativa → gli esami DI CUI PARLARE con il medico, in tre
 *    gruppi («di solito in un controllo generale», «da chiedere, per te», «non per tutti»). Non è una prescrizione: ogni
 *    voce dice perché compare e rimanda al medico. Più lo storico (quando li hai fatti l'ultima volta) e il foglio.
 * 2. PRIMA DEL PRELIEVO: gli esami scelti → la lista di preparazione (digiuno, acqua, caffè, medicine, sport, urine).
 *
 * Le regole seguono le fonti della sezione (NHS Health Check 40–74, USPSTF 35–70 per la glicemia, carta del rischio
 * ISS 40–69, programma PSA lombardo 50–69, Choosing Wisely per la vitamina D). Nessuna voce dice «fai».
 */

export const CHIAVI_ESAMI = { piano: "cp-esami-piano", prelievo: "cp-esami-prelievo" } as const;

export type Sesso = "donna" | "uomo" | "nd";
export type UltimoControllo = "meno-1" | "1-2" | "3-5" | "oltre-5" | "mai" | "";

export type Profilo = {
  anno: string;
  sesso: Sesso;
  famiglia: boolean; // diabete, colesterolo alto o infarto giovane in famiglia
  peso: boolean; // peso alto, detto dal medico
  pressione: boolean; // pressione alta
  stanco: boolean; // stanchezza da settimane
  farmaci: boolean; // medicine ogni giorno
  ultimo: UltimoControllo;
};

export const PROFILO_VUOTO = (): Profilo => ({ anno: "", sesso: "nd", famiglia: false, peso: false, pressione: false, stanco: false, farmaci: false, ultimo: "" });

export type Gruppo = "solito" | "per-te" | "non-per-tutti";
export type Voce = { id: string; nome: string; perche: string; gruppo: Gruppo; href: string };

export const GRUPPI: { id: Gruppo; t: string; d: string }[] = [
  { id: "solito", t: "Di solito in un controllo generale", d: "Gli esami da cui molti medici partono con un adulto. Il tuo medico può togliere o aggiungere." },
  { id: "per-te", t: "Da chiedere al medico, per te", d: "Compaiono per l'età o per le risposte che hai dato: chiedi se hanno senso nel tuo caso." },
  { id: "non-per-tutti", t: "Non per tutti", d: "Esami utili in situazioni precise, spesso chiesti senza motivo." },
];

export function eta(anno: string, oggi = new Date()): number | null {
  if (!/^\d{4}$/.test(anno)) return null;
  const a = Number(anno);
  const e = oggi.getFullYear() - a;
  return e >= 0 && e <= 110 ? e : null;
}

const G = (s: string) => `/guide/${s}`;

/** Il piano: gli esami di cui parlare, con il perché. Vuoto se l'età non è valida o è sotto i 18 anni. */
export function pianoEsami(p: Profilo, oggi = new Date()): Voce[] {
  const e = eta(p.anno, oggi);
  if (e === null || e < 18) return [];
  const v: Voce[] = [
    { id: "emocromo", nome: "Emocromo", perche: "È il punto di partenza di quasi ogni controllo generale.", gruppo: "solito", href: G("emocromo") },
    { id: "glicemia", nome: "Glicemia", perche: p.famiglia || p.peso ? "Lo zucchero nel sangue: conta di più con il diabete in famiglia o il peso alto." : "Lo zucchero nel sangue, a digiuno.", gruppo: "solito", href: G("glicemia") },
    {
      id: "lipidi",
      nome: "Colesterolo e trigliceridi",
      perche: e >= 40 ? "Dopo i 40 anni entrano nel calcolo del rischio di cuore e vasi." : p.famiglia ? "Con colesterolo alto o infarti giovani in famiglia, il medico può chiederli prima dei 40." : "I grassi nel sangue: il medico decide ogni quanto controllarli.",
      gruppo: "solito",
      href: G("colesterolo-totale"),
    },
    { id: "creatinina", nome: "Creatinina", perche: p.pressione || p.farmaci ? "Come lavorano i reni: conta di più con la pressione alta e alcune medicine." : "Come lavorano i reni.", gruppo: "solito", href: G("creatinina") },
    { id: "transaminasi", nome: "Transaminasi (ALT e AST)", perche: "Un'idea di come sta il fegato.", gruppo: "solito", href: G("transaminasi-alt-ast") },
    { id: "urine", nome: "Esame delle urine", perche: "Reni e vie urinarie, con un campione raccolto a casa.", gruppo: "solito", href: G("esame-delle-urine") },
  ];
  if (p.famiglia || p.peso || e >= 45)
    v.push({
      id: "glicata",
      nome: "Emoglobina glicata",
      perche: p.famiglia ? "Con il diabete in famiglia il medico la chiede a volte insieme alla glicemia." : p.peso ? "Con il peso alto, dai 35 ai 70 anni, in alcuni Paesi si controlla la glicemia media." : "Dopo i 45 anni il medico la considera in base al rischio.",
      gruppo: "per-te",
      href: G("emoglobina-glicata"),
    });
  if (p.stanco) {
    v.push({ id: "tsh", nome: "TSH (tiroide)", perche: "Con una stanchezza che dura settimane, il medico guarda spesso anche la tiroide.", gruppo: "per-te", href: G("tsh") });
    v.push({ id: "ferritina", nome: "Ferritina", perche: p.sesso === "donna" && e < 55 ? "Con stanchezza e ciclo, le scorte di ferro sono tra le prime cose che il medico guarda." : "Con stanchezza e anemia, le scorte di ferro aiutano a capire.", gruppo: "per-te", href: G("ferritina") });
  }
  if (p.farmaci) v.push({ id: "controllo-farmaci", nome: "Gli esami delle tue medicine", perche: "Alcune medicine si controllano con esami precisi: chiedi quali e ogni quanto a chi te le prescrive.", gruppo: "per-te", href: "/prevenzione/esami-di-base/prendo-farmaci-ogni-giorno" });
  if (e >= 40 && e <= 69) v.push({ id: "rischio-cv", nome: "Il rischio di cuore e vasi", perche: "Dai 40 ai 69 anni il medico può stimarlo con la carta del Progetto Cuore dell'ISS: servono pressione, colesterolo, glicemia e fumo.", gruppo: "per-te", href: "/prevenzione/esami-di-base/dopo-i-40-anni" });
  if (p.sesso === "uomo" && e >= 50 && e <= 69) v.push({ id: "psa", nome: "PSA", perche: "Dai 50 ai 69 anni se ne parla con il medico; in Lombardia c'è un programma pubblico.", gruppo: "per-te", href: "/prevenzione/screening/prostata-psa" });
  v.push({ id: "vitamina-d", nome: "Vitamina D", perche: "Utile in situazioni precise (ossa fragili, alcune malattie e medicine), non come esame per tutti.", gruppo: "non-per-tutti", href: "/prevenzione/esami-di-base/esami-che-non-servono-a-tutti" });
  v.push({ id: "marcatori", nome: "Marcatori tumorali", perche: "Servono a seguire una malattia già nota; nelle persone sane danno molti falsi allarmi.", gruppo: "non-per-tutti", href: "/prevenzione/esami-di-base/esami-che-non-servono-a-tutti" });
  if (!(p.sesso === "uomo" && e >= 50 && e <= 69) && p.sesso === "uomo") v.push({ id: "psa", nome: "PSA", perche: "Fuori dai 50–69 anni se ne parla con il medico solo in situazioni precise.", gruppo: "non-per-tutti", href: G("psa") });
  return v;
}

/** Note in cima al piano, in base all'età e all'ultimo controllo. */
export function notePiano(p: Profilo, oggi = new Date()): string[] {
  const e = eta(p.anno, oggi);
  const n: string[] = [];
  if (e === null) return n;
  if (e < 18) return ["Questo elenco è pensato per gli adulti: per bambini e ragazzi ne parla il pediatra o il medico di famiglia."];
  if (e >= 75) n.push("Con più anni il medico sceglie gli esami anche in base alla salute generale e alle medicine: l'elenco qui sotto è solo un punto di partenza.");
  if (p.ultimo === "oltre-5" || p.ultimo === "mai") n.push("Se non fai controlli da molti anni, comincia da una visita dal medico di famiglia: misura la pressione e sceglie gli esami con te.");
  n.push("La pressione non è un esame del sangue, ma è il primo controllo: misurala dal medico, in farmacia o a casa.");
  return n;
}

/* ------------------------------------------------------------------ Lo storico */

/** Data dell'ultima volta (AAAA-MM) per esame. */
export type Storico = Record<string, string>;

export const meseValido = (s: string) => /^\d{4}-(0[1-9]|1[0-2])$/.test(s);

/** Mesi passati da AAAA-MM a oggi (null se la data non è valida o è nel futuro). */
export function mesiDa(mese: string, oggi = new Date()): number | null {
  if (!meseValido(mese)) return null;
  const [a, m] = mese.split("-").map(Number);
  const d = (oggi.getFullYear() - a) * 12 + (oggi.getMonth() + 1 - m);
  return d >= 0 ? d : null;
}

export function quandoTesto(mesi: number): string {
  if (mesi === 0) return "questo mese";
  if (mesi === 1) return "un mese fa";
  if (mesi < 24) return `${mesi} mesi fa`;
  const anni = Math.floor(mesi / 12);
  return `${anni} anni fa`;
}

/** Il promemoria discreto: un evento il primo del mese scelto, con l'avviso una settimana prima. */
export function buildEsamiIcs(mese: string, stamp = new Date()): string {
  if (!meseValido(mese)) return "";
  const dtstamp = stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const d = `${mese.replace("-", "")}01`;
  const titolo = "Promemoria: sentire il medico";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Cura Privata//Esami di base//IT",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:esami-${d}@cura-privata`,
    `DTSTAMP:${dtstamp}`,
    `DTSTART;VALUE=DATE:${d}`,
    `SUMMARY:${icsEscape(titolo)}`,
    `DESCRIPTION:${icsEscape("Dal tuo piano esami di Cura Privata.")}`,
    "BEGIN:VALARM",
    "TRIGGER:-P7D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsEscape(titolo)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

/* ------------------------------------------------------------------ Prima del prelievo */

export const ESAMI_PRELIEVO = [
  { id: "emocromo", t: "Emocromo" },
  { id: "glicemia", t: "Glicemia" },
  { id: "lipidi", t: "Colesterolo e trigliceridi" },
  { id: "creatinina", t: "Creatinina" },
  { id: "transaminasi", t: "Transaminasi" },
  { id: "glicata", t: "Emoglobina glicata" },
  { id: "tsh", t: "TSH (tiroide)" },
  { id: "ferritina", t: "Ferritina" },
  { id: "psa", t: "PSA" },
  { id: "urine", t: "Esame delle urine" },
] as const;
export type EsamePrelievo = (typeof ESAMI_PRELIEVO)[number]["id"];

export type Preparazione = { id: string; t: string; d: string; tono?: "attenzione" };

/** La lista di preparazione per gli esami scelti. Le regole valgono «di solito»: conta il laboratorio. */
export function preparazione(scelti: string[]): Preparazione[] {
  const s = new Set(scelti);
  const out: Preparazione[] = [];
  if (s.size === 0) return out;
  const digiuno = s.has("glicemia") || s.has("lipidi");
  if (digiuno)
    out.push({ id: "digiuno", t: "Digiuno di 8–12 ore", d: s.has("lipidi") && !s.has("glicemia") ? "Per colesterolo e trigliceridi alcuni laboratori lo chiedono e altri no: chiedi quando prenoti. Di solito: cena leggera, poi solo acqua." : "Una cena leggera la sera prima, poi solo acqua fino al prelievo. Niente caffè, tè, latte, gomme o caramelle." });
  else out.push({ id: "niente-digiuno", t: "Digiuno di solito non richiesto", d: "Per questi esami di solito si può fare colazione leggera: conferma con il laboratorio quando prenoti." });
  out.push({ id: "acqua", t: "Acqua sì", d: "Bere acqua aiuta a trovare la vena, anche quando serve il digiuno." });
  if (s.has("transaminasi") || s.has("creatinina") || s.has("psa"))
    out.push({ id: "sport", t: "Niente sforzi intensi nei due giorni prima", d: s.has("psa") ? "Un allenamento duro, o un giro lungo in bicicletta per il PSA, può alzare alcuni valori. Per il PSA anche un'eiaculazione nei due giorni prima." : "Un allenamento duro alza transaminasi, creatinina e gli enzimi dei muscoli." });
  if (s.has("lipidi") || s.has("transaminasi")) out.push({ id: "alcol", t: "Niente alcol la sera prima", d: "Alza i trigliceridi e alcuni esami del fegato." });
  out.push({ id: "medicine", t: "Medicine come sempre, salvo indicazioni", d: "Non spostarle né saltarle di tua iniziativa. Se prendi medicine per il diabete, chiedi al medico come fare con il digiuno.", tono: "attenzione" });
  if (s.has("tsh")) out.push({ id: "tiroide", t: "La pastiglia della tiroide", d: "Se la prendi, chiedi al medico se prenderla dopo il prelievo, il giorno dell'esame." });
  out.push({ id: "biotina", t: "Integratori con biotina", d: s.has("tsh") ? "Quelli per capelli e unghie possono falsare il TSH: dillo al laboratorio e chiedi al medico se fare una pausa prima." : "Quelli per capelli e unghie possono falsare alcuni esami: dillo al laboratorio." });
  if (s.has("ferritina")) out.push({ id: "ferro", t: "Integratori di ferro", d: "Se li prendi, dillo al medico e al laboratorio: cambiano il risultato." });
  if (s.has("urine")) out.push({ id: "urine", t: "La raccolta delle urine", d: "Contenitore sterile, prima urina del mattino, a metà getto. Portala entro poche ore. Durante il ciclo, se puoi, sposta la raccolta o dillo al laboratorio." });
  out.push({ id: "portare", t: "Da portare", d: "Tessera sanitaria, documento, codice NRE della ricetta, l'elenco delle medicine e degli integratori." });
  return out;
}

/** Promemoria discreto la sera prima del prelievo (alle 20:00). */
export function buildPrelievoIcs(data: string, stamp = new Date()): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || Number.isNaN(Date.parse(`${data}T00:00:00Z`))) return "";
  const prima = new Date(`${data}T12:00:00Z`);
  prima.setUTCDate(prima.getUTCDate() - 1);
  const d = prima.toISOString().slice(0, 10).replace(/-/g, "");
  const dtstamp = stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const titolo = "Promemoria per domani mattina";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Cura Privata//Prima del prelievo//IT",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:prelievo-${d}@cura-privata`,
    `DTSTAMP:${dtstamp}`,
    `DTSTART:${d}T200000`,
    `DTEND:${d}T201500`,
    `SUMMARY:${icsEscape(titolo)}`,
    `DESCRIPTION:${icsEscape("Dalla lista «Prima del prelievo» di Cura Privata.")}`,
    "BEGIN:VALARM",
    "TRIGGER:PT0M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsEscape(titolo)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}
