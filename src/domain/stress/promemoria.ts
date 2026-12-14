import { fold, icsEscape } from "@/domain/famiglia/promemoria";

/**
 * Promemoria della pausa (11/12/2026, sezione stress, punto 12): un evento al giorno nel calendario del telefono, a ogni
 * orario scelto, per `giorni` giorni. Il titolo non parla di stress né di salute: dice solo che cosa fare.
 */
export const TESTO_PAUSA = "Una pausa di due minuti: respira piano, muovi le spalle.";

export function buildPausaIcs(orari: string[], giorni: number, dal: string, stamp = new Date()): string {
  const dtstamp = stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cura Privata//Pausa//IT", "CALSCALE:GREGORIAN"];
  for (const o of orari.filter((x) => /^([01]\d|2[0-3]):[0-5]\d$/.test(x))) {
    const giorno = dal.replace(/-/g, "");
    const inizio = Number(o.slice(0, 2)) * 60 + Number(o.slice(3));
    const fine = inizio + 5;
    const hhmm = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}${String(m % 60).padStart(2, "0")}00`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:pausa-${dal}-${o.replace(":", "")}@cura-privata`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART:${giorno}T${hhmm(inizio)}`,
      `DTEND:${giorno}T${hhmm(fine)}`,
      `RRULE:FREQ=DAILY;COUNT=${Math.max(1, Math.min(60, giorni))}`,
      `SUMMARY:${icsEscape("Pausa di due minuti")}`,
      `DESCRIPTION:${icsEscape(`${TESTO_PAUSA} La guida è nella pagina Stress di Cura Privata.`)}`,
      "BEGIN:VALARM",
      "TRIGGER:PT0M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape(TESTO_PAUSA)}`,
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
