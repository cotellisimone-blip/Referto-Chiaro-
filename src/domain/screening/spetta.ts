import { fold, icsEscape } from "@/domain/famiglia/promemoria";

/**
 * «Che cosa mi spetta» (12/12/2026, screening punti 2, 3, 9, 10, 15): dato l'anno di nascita, il sesso, la Regione e
 * qualche risposta, dice quali screening organizzati e gratuiti riguardano una persona adesso, quando torna il
 * prossimo invito se si segna l'ultimo esame, e che cosa decidere col medico. Le regole sono SOLO quelle verificate il
 * 12/12/2026: nazionali (ISS, LEA) e della Regione Lombardia; per le altre Regioni si indicano le età nazionali e la
 * fascia allargata «da chiedere». Non legge esiti al posto del medico: l'esito si segna solo come «nessun
 * approfondimento» o «richiamo/controlli», e un richiamo esce dal calendario ordinario.
 */

export type Sesso = "donna" | "uomo" | "non-dico";
export type Regione = "lombardia" | "altra";
export type ProgrammaId = "mammografia" | "pap" | "hpv" | "colon" | "psa" | "polmone" | "hcv";
export type Familiare = "seno-ovaio" | "colon" | "prostata";
export type Esito = "regolare" | "richiamo" | "psa-sotto-1" | "psa-1-3" | "psa-3-o-piu";

export interface EsameFatto {
  programma: ProgrammaId;
  /** «AAAA-MM». */
  data: string;
  esito: Esito;
}

export interface ProfiloScreening {
  id: string;
  /** «Io», o il nome di un familiare. */
  nome: string;
  nascita: number | null;
  sesso: Sesso;
  regione: Regione;
  /** Vaccino anti-HPV fatto entro i 15 anni (solo per il Pap test in Lombardia). */
  vaccinoHpv15: "si" | "no" | "non-so";
  fumoForte: boolean;
  familiari: Familiare[];
  esami: EsameFatto[];
}

export const PROFILO_VUOTO = (id = "io", nome = "Io"): ProfiloScreening => ({
  id,
  nome,
  nascita: null,
  sesso: "non-dico",
  regione: "lombardia",
  vaccinoHpv15: "non-so",
  fumoForte: false,
  familiari: [],
  esami: [],
});

export const PROGRAMMI: Record<ProgrammaId, { nome: string; breve: string; slug: string; per: Sesso[] }> = {
  mammografia: { nome: "Mammografia", breve: "seno", slug: "seno-mammografia", per: ["donna"] },
  pap: { nome: "Pap test", breve: "collo dell'utero", slug: "collo-dell-utero-test-hpv", per: ["donna"] },
  hpv: { nome: "Test HPV", breve: "collo dell'utero", slug: "collo-dell-utero-test-hpv", per: ["donna"] },
  colon: { nome: "Sangue occulto nelle feci", breve: "colon retto", slug: "colon-retto-sangue-occulto", per: ["donna", "uomo"] },
  psa: { nome: "PSA", breve: "prostata", slug: "prostata-psa", per: ["uomo"] },
  polmone: { nome: "TAC del polmone a bassa dose", breve: "polmone", slug: "polmone-tac", per: ["donna", "uomo"] },
  hcv: { nome: "Esame per l'epatite C", breve: "epatite C", slug: "epatite-c", per: ["donna", "uomo"] },
};

export const PROGRAMMI_ORDINE: ProgrammaId[] = ["mammografia", "pap", "hpv", "colon", "psa", "polmone", "hcv"];

export type Stato = "ora" | "in-regola" | "richiamo" | "chiedi" | "piu-avanti" | "fatto";

export interface VoceSpetta {
  programma: ProgrammaId;
  stato: Stato;
  /** Una frase: che cosa vale per questa persona. */
  testo: string;
  /** Ogni quanto, a parole. */
  ogni?: string;
  /** Mese del prossimo invito previsto («AAAA-MM»), se si conosce l'ultimo esame. */
  prossimo?: string;
  traAnni?: number;
  ultimo?: EsameFatto;
  /** Avvisi da dire accanto (familiari, fumo…). */
  nota?: string;
}

const piuMesi = (ym: string, mesi: number) => {
  const [a, m] = ym.split("-").map(Number);
  const t = a * 12 + (m - 1) + mesi;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`;
};
export const meseValido = (s: string) => /^(19|20)\d\d-(0[1-9]|1[0-2])$/.test(s);

/** Intervallo in anni tra un esame e il successivo, per età e Regione; null se il programma non lo prevede. */
export function intervallo(p: ProgrammaId, eta: number, regione: Regione, esito?: Esito): number | null {
  if (p === "mammografia") return regione === "lombardia" && eta < 50 ? 1 : 2;
  if (p === "pap") return 3;
  if (p === "hpv") return 5;
  if (p === "colon") return 2;
  if (p === "psa") return esito === "psa-sotto-1" ? 5 : esito === "psa-1-3" ? 2 : null;
  return null;
}

function ultimoDi(profilo: ProfiloScreening, p: ProgrammaId | ProgrammaId[]): EsameFatto | undefined {
  const ids = Array.isArray(p) ? p : [p];
  return profilo.esami
    .filter((e) => ids.includes(e.programma) && meseValido(e.data))
    .sort((a, b) => b.data.localeCompare(a.data))[0];
}

const anni = (n: number) => `${n} ${n === 1 ? "anno" : "anni"}`;

/** Le voci per una persona, oggi. `oggi` è «AAAA-MM» (il mese corrente). */
export function cheCosaMiSpetta(profilo: ProfiloScreening, oggi: string): VoceSpetta[] {
  const out: VoceSpetta[] = [];
  if (!profilo.nascita || !meseValido(oggi)) return out;
  const annoOggi = Number(oggi.slice(0, 4));
  const eta = annoOggi - profilo.nascita;
  if (eta < 18 || eta > 110) return out;
  const L = profilo.regione === "lombardia";
  const donna = profilo.sesso !== "uomo";
  const uomo = profilo.sesso !== "donna";
  const fam = new Set(profilo.familiari);

  /** Il programma riguarda adesso: calcola il prossimo dall'ultimo esame. */
  const conCalendario = (p: ProgrammaId, ogni: string, testo: string, nota?: string, ultimoIds?: ProgrammaId[]) => {
    const u = ultimoDi(profilo, ultimoIds ?? p);
    if (u?.esito === "richiamo" || u?.esito === "psa-3-o-piu") {
      out.push({ programma: p, stato: "richiamo", ogni, ultimo: u, nota, testo: "Dopo un richiamo o un valore da approfondire, il prossimo passo lo decide il centro screening o il medico, non questo calendario." });
      return;
    }
    const iv = u ? intervallo(u.programma === "pap" && p === "hpv" ? "pap" : p, eta, profilo.regione, u.esito) : null;
    if (u && iv) {
      const prossimo = piuMesi(u.data, iv * 12);
      if (prossimo > oggi) {
        out.push({ programma: p, stato: "in-regola", ogni, prossimo, ultimo: u, nota, testo });
        return;
      }
      out.push({ programma: p, stato: "ora", ogni, prossimo, ultimo: u, nota, testo: `${testo} L'ultimo esame segnato è di più di ${anni(iv)} fa: l'invito dovrebbe essere arrivato.` });
      return;
    }
    out.push({ programma: p, stato: "ora", ogni, nota, testo });
  };
  const piuAvanti = (p: ProgrammaId, da: number, testo: string) => {
    if (da - eta > 0 && da - eta <= 30) out.push({ programma: p, stato: "piu-avanti", traAnni: da - eta, testo });
  };

  // Seno
  if (donna) {
    const notaSeno = fam.has("seno-ovaio") ? "Con una madre, sorella o figlia con tumore del seno o dell'ovaio, i controlli possono cominciare prima o essere diversi: parlane con il medico." : undefined;
    if (L && eta >= 45 && eta <= 74) conCalendario("mammografia", eta < 50 ? "ogni anno fino ai 49, poi ogni 2 anni" : "ogni 2 anni", "In Lombardia la mammografia è offerta dai 45 ai 74 anni, gratis, con una lettera della ATS.", notaSeno);
    else if (!L && eta >= 50 && eta <= 69) conCalendario("mammografia", "ogni 2 anni", "In tutta Italia la mammografia è offerta ogni 2 anni dai 50 ai 69 anni, gratis, con una lettera della ASL.", notaSeno);
    else if (!L && ((eta >= 45 && eta < 50) || (eta > 69 && eta <= 74))) out.push({ programma: "mammografia", stato: "chiedi", ogni: "dipende dalla Regione", nota: notaSeno, testo: "Alcune Regioni offrono la mammografia anche alla tua età: chiedi al centro screening della tua ASL." });
    else if (eta < 45) {
      piuAvanti("mammografia", L ? 45 : 50, `Dai ${L ? 45 : 50} anni arriverà la lettera per la mammografia.`);
      if (notaSeno && eta >= 30) out.push({ programma: "mammografia", stato: "chiedi", nota: notaSeno, testo: "Con la tua storia familiare, da che età cominciare i controlli del seno si decide con il medico." });
    } else if (eta > 74) out.push({ programma: "mammografia", stato: "chiedi", testo: "Dopo i 74 anni la mammografia non arriva più con l'invito: se continuarla si decide con il medico." });
  }

  // Collo dell'utero
  if (donna) {
    const vaccinataLombardia = L && profilo.vaccinoHpv15 === "si";
    if (eta >= 25 && eta <= 29 && !vaccinataLombardia) conCalendario("pap", "ogni 3 anni", "Dai 25 ai 29 anni lo screening del collo dell'utero si fa con il Pap test, gratis, con una lettera.");
    else if (eta >= 25 && eta <= 29 && vaccinataLombardia) out.push({ programma: "hpv", stato: "piu-avanti", traAnni: 30 - eta, testo: "In Lombardia chi ha fatto il vaccino anti-HPV entro i 15 anni comincia di solito a 30 anni con il test HPV." });
    else if (eta >= 30 && eta <= 64) conCalendario("hpv", "ogni 5 anni", "Dai 30 ai 64 anni lo screening si fa con il test HPV, gratis, con una lettera.", undefined, ["hpv", "pap"]);
    else if (eta < 25) piuAvanti("pap", 25, "Dai 25 anni arriverà la lettera per il Pap test.");
  }

  // Colon retto
  if (donna || uomo) {
    const notaColon = fam.has("colon") ? "Con un genitore, fratello o figlio con tumore del colon, di solito si fa la colonscopia e prima dei 50 anni: parlane con il medico." : undefined;
    if (eta >= 50 && eta <= (L ? 74 : 69)) conCalendario("colon", "ogni 2 anni", L ? "In Lombardia il test del sangue occulto è offerto dai 50 ai 74 anni; il kit si ritira in farmacia, anche senza lettera." : "Il test del sangue occulto è offerto ogni 2 anni dai 50 ai 69 anni; il kit di solito si ritira in farmacia.", notaColon);
    else if (!L && eta > 69 && eta <= 74) out.push({ programma: "colon", stato: "chiedi", ogni: "dipende dalla Regione", nota: notaColon, testo: "Molte Regioni offrono il test anche fino ai 74 anni: chiedi al centro screening della tua ASL." });
    else if (eta < 50) {
      piuAvanti("colon", 50, "Dai 50 anni arriverà l'invito per il test del sangue occulto.");
      if (notaColon) out.push({ programma: "colon", stato: "chiedi", testo: "Con i tuoi familiari, i controlli del colon si decidono con il medico, anche prima dei 50 anni.", nota: notaColon });
    }
  }

  // Prostata
  if (uomo && profilo.sesso === "uomo") {
    const notaPsa = fam.has("prostata") ? "Con un padre o un fratello con tumore della prostata, nel programma lombardo si passa direttamente alla visita urologica; altrove se ne parla con il medico, anche prima dei 50 anni." : undefined;
    if (L && eta >= 50 && eta <= 70) {
      const u = ultimoDi(profilo, "psa");
      if (u?.esito === "psa-3-o-piu" || u?.esito === "richiamo") out.push({ programma: "psa", stato: "richiamo", ultimo: u, nota: notaPsa, testo: "Con un PSA da approfondire il programma prenota la visita urologica: i passi dopo li decide l'urologo." });
      else if (u && (u.esito === "psa-sotto-1" || u.esito === "psa-1-3")) {
        const iv = intervallo("psa", eta, "lombardia", fam.has("prostata") ? "psa-1-3" : u.esito) ?? 2;
        const prossimo = piuMesi(u.data, iv * 12);
        out.push({ programma: "psa", stato: prossimo > oggi ? "in-regola" : "ora", prossimo, ultimo: u, ogni: `nuovo PSA dopo ${anni(iv)}`, nota: notaPsa, testo: "Nel programma lombardo il prossimo PSA dipende dal valore dell'ultimo." });
      } else out.push({ programma: "psa", stato: "ora", ogni: "dipende dal valore", nota: notaPsa, testo: "In Lombardia c'è un programma per gli uomini dai 50 ai 69 anni: si comincia con un questionario sul Fascicolo sanitario, poi un PSA gratuito senza ricetta." });
    } else if (!L && eta >= 50 && eta <= 70) out.push({ programma: "psa", stato: "chiedi", nota: notaPsa, testo: "Nella tua Regione il PSA non arriva con una lettera: farlo o no si decide con il medico, conoscendo pro e contro." });
    else if (eta < 50 && eta >= 40 && notaPsa) out.push({ programma: "psa", stato: "chiedi", nota: notaPsa, testo: "Con i tuoi familiari, se e quando fare il PSA si decide con il medico." });
    else if (eta < 50) piuAvanti("psa", 50, L ? "Dai 50 anni potrai entrare nel programma lombardo del PSA." : "Dai 50 anni potrai parlare del PSA con il medico.");
  }

  // Polmone
  if (profilo.fumoForte && eta >= 55 && eta <= 74) out.push({ programma: "polmone", stato: "chiedi", testo: "Per i forti fumatori ed ex fumatori c'è la TAC a bassa dose della Rete italiana screening polmonare: ci si iscrive sul sito del programma, e i criteri li verifica il centro." });
  else if (profilo.fumoForte && eta < 55) piuAvanti("polmone", 55, "Dai 55 anni potrai chiedere la TAC del polmone; intanto, smettere di fumare è la cosa che fa più differenza.");

  // Epatite C
  if (profilo.nascita >= 1969 && profilo.nascita <= 1989) {
    const u = ultimoDi(profilo, "hcv");
    if (u) out.push({ programma: "hcv", stato: "fatto", ultimo: u, testo: u.esito === "richiamo" ? "Con un risultato da approfondire, i passi dopo li decide il medico o il centro." : "Lo screening dell'epatite C si fa una volta: per te è fatto." });
    else out.push({ programma: "hcv", stato: "ora", ogni: "una volta nella vita", testo: L ? "Per chi è nato tra il 1969 e il 1989, in Lombardia l'esame è gratuito: si fa in un punto prelievi, senza ricetta." : "Per chi è nato tra il 1969 e il 1989 c'è lo screening gratuito dell'epatite C. Il medico o la Regione dicono dove." });
  }

  const ord: Record<Stato, number> = { richiamo: 0, ora: 1, chiedi: 2, "in-regola": 3, fatto: 4, "piu-avanti": 5 };
  return out.sort((a, b) => ord[a.stato] - ord[b.stato] || (a.prossimo ?? "").localeCompare(b.prossimo ?? "") || (a.traAnni ?? 0) - (b.traAnni ?? 0));
}

/**
 * Il promemoria nel calendario del telefono (punto 15): un evento per ogni prossimo invito previsto, il primo giorno
 * del mese, con un avviso il giorno prima. I titoli non dicono l'esame se `discreto` è vero (lo è di partenza).
 */
export function buildScreeningIcs(voci: { nome: string; programma: ProgrammaId; prossimo?: string }[], discreto = true, stamp = new Date()): string {
  const dtstamp = stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cura Privata//Screening//IT", "CALSCALE:GREGORIAN"];
  for (const v of voci) {
    if (!v.prossimo || !meseValido(v.prossimo)) continue;
    const giorno = `${v.prossimo.replace("-", "")}01`;
    const chi = v.nome && v.nome !== "Io" ? ` (${v.nome})` : "";
    const titolo = discreto ? `Controllo da prenotare${chi}` : `${PROGRAMMI[v.programma].nome}: controlla l'invito${chi}`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:screening-${PROGRAMMI_ORDINE.indexOf(v.programma)}-${v.prossimo}-${v.nome.toLowerCase().replace(/[^a-z0-9]+/g, "-")}@cura-privata`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;VALUE=DATE:${giorno}`,
      `SUMMARY:${icsEscape(titolo)}`,
      `DESCRIPTION:${icsEscape("Se l'invito non è arrivato, chiama il centro screening della tua ATS o ASL. Il registro è nella pagina Screening di Cura Privata.")}`,
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape(titolo)}`,
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
