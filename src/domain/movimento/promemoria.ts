import { fold, icsEscape } from "@/domain/famiglia/promemoria";

/**
 * Promemoria del movimento (12/12/2026, punto 15): un evento ripetuto ogni settimana nei giorni scelti, all'ora scelta,
 * più il «riepilogo della domenica» sera. Nel calendario del telefono, senza email né notifiche dal sito. I titoli non
 * parlano di salute: dicono solo che cosa fare.
 */
export const GIORNI_ICS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"] as const;
export const GIORNI_NOME = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"] as const;

const hhmm = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}${String(m % 60).padStart(2, "0")}00`;

/** Il primo giorno, da `dal` in poi, che cade in uno dei giorni della settimana scelti (0 = lunedì). */
function primoGiorno(dal: string, giorni: number[]): string {
  const d = new Date(`${dal}T12:00:00Z`);
  for (let i = 0; i < 7; i++) {
    const g = (d.getUTCDay() + 6) % 7;
    if (giorni.includes(g)) break;
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return d.toISOString().slice(0, 10);
}

export function buildMovimentoIcs(opts: { giorni: number[]; ora: string; settimane: number; dal: string; riepilogo: boolean }, stamp = new Date()): string {
  const dtstamp = stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cura Privata//Movimento//IT", "CALSCALE:GREGORIAN"];
  const settimane = Math.max(1, Math.min(12, Math.round(opts.settimane)));
  const giorni = [...new Set(opts.giorni.filter((g) => Number.isInteger(g) && g >= 0 && g <= 6))].sort();
  const oraOk = /^([01]\d|2[0-3]):[0-5]\d$/.test(opts.ora);
  if (giorni.length && oraOk) {
    const inizio = Number(opts.ora.slice(0, 2)) * 60 + Number(opts.ora.slice(3));
    const giorno = primoGiorno(opts.dal, giorni).replace(/-/g, "");
    lines.push(
      "BEGIN:VEVENT",
      `UID:movimento-${opts.dal}-${opts.ora.replace(":", "")}@cura-privata`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART:${giorno}T${hhmm(inizio)}`,
      `DTEND:${giorno}T${hhmm(inizio + 30)}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${giorni.map((g) => GIORNI_ICS[g]).join(",")};COUNT=${settimane * giorni.length}`,
      `SUMMARY:${icsEscape("Il tuo movimento di oggi")}`,
      `DESCRIPTION:${icsEscape("La seduta di oggi è nel percorso della pagina Movimento di Cura Privata. Poi trenta secondi di diario.")}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT10M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape("Tra dieci minuti: il tuo movimento di oggi.")}`,
      "END:VALARM",
      "END:VEVENT",
    );
  }
  if (opts.riepilogo) {
    const dom = primoGiorno(opts.dal, [6]).replace(/-/g, "");
    lines.push(
      "BEGIN:VEVENT",
      `UID:movimento-riepilogo-${opts.dal}@cura-privata`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART:${dom}T190000`,
      `DTEND:${dom}T191000`,
      `RRULE:FREQ=WEEKLY;BYDAY=SU;COUNT=${settimane}`,
      `SUMMARY:${icsEscape("La tua settimana di movimento")}`,
      `DESCRIPTION:${icsEscape("Apri la pagina Movimento di Cura Privata: il riepilogo della settimana e la prossima tappa.")}`,
      "BEGIN:VALARM",
      "TRIGGER:PT0M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape("Come è andata la settimana?")}`,
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
