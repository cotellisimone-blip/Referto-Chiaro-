/**
 * S5 (2/12/2026, sì di Simone): calendario della prevenzione per età. Solo i programmi di screening ORGANIZZATI e
 * GRATUITI del Servizio sanitario nazionale (stessi dati di /prevenzione/screening, fonte: Ministero della Salute,
 * programmi di screening oncologici): non diamo ordini sugli esami. Le età possono cambiare da Regione a Regione.
 */
export type Sesso = "donna" | "uomo" | "non-dico";

export interface ProgrammaScreening {
  id: string;
  nome: string;
  per: Sesso[];
  da: number;
  a: number;
  /** Fascia allargata offerta da alcune Regioni. */
  daRegioni?: number;
  aRegioni?: number;
  ogni: string;
  come: string;
  guida: string;
}

export const PROGRAMMI_SCREENING: ProgrammaScreening[] = [
  { id: "pap", nome: "Pap test", per: ["donna"], da: 25, a: 29, ogni: "ogni 3 anni", come: "La lettera arriva a casa dalla tua ASL o ATS.", guida: "/guide/pap-test-e-hpv-test" },
  { id: "hpv", nome: "Test HPV", per: ["donna"], da: 30, a: 64, ogni: "ogni 5 anni", come: "La lettera arriva a casa dalla tua ASL o ATS.", guida: "/guide/pap-test-e-hpv-test" },
  { id: "mammografia", nome: "Mammografia", per: ["donna"], da: 50, a: 69, daRegioni: 45, aRegioni: 74, ogni: "ogni 2 anni", come: "La lettera arriva a casa; in alcune Regioni si prenota anche da sé.", guida: "/guide/mammografia" },
  { id: "colon", nome: "Sangue occulto nelle feci", per: ["donna", "uomo", "non-dico"], da: 50, a: 69, aRegioni: 74, ogni: "ogni 2 anni", come: "In molte Regioni il kit si ritira in farmacia.", guida: "/guide/sangue-occulto-nelle-feci" },
];

export interface VoceCalendario {
  programma: ProgrammaScreening;
  stato: "ora" | "forse-ora" | "piu-avanti";
  /** Tra quanti anni comincia (solo «più avanti»). */
  traAnni?: number;
}

/** Programmi che riguardano questa età: adesso, forse adesso (dipende dalla Regione), o più avanti (entro 30 anni). */
export function calendarioPerEta(eta: number, sesso: Sesso): VoceCalendario[] {
  if (!Number.isFinite(eta) || eta < 18 || eta > 99) return [];
  const out: VoceCalendario[] = [];
  for (const p of PROGRAMMI_SCREENING) {
    if (sesso !== "non-dico" && !p.per.includes(sesso)) continue;
    // Senza il sesso mostriamo tutti i programmi, dicendo per chi sono.
    const lo = p.daRegioni ?? p.da;
    const hi = p.aRegioni ?? p.a;
    if (eta >= p.da && eta <= p.a) out.push({ programma: p, stato: "ora" });
    else if (eta >= lo && eta <= hi) out.push({ programma: p, stato: "forse-ora" });
    else if (eta < lo && lo - eta <= 30) out.push({ programma: p, stato: "piu-avanti", traAnni: lo - eta });
  }
  const order = { ora: 0, "forse-ora": 1, "piu-avanti": 2 } as const;
  return out.sort((a, b) => order[a.stato] - order[b.stato] || (a.traAnni ?? 0) - (b.traAnni ?? 0));
}
