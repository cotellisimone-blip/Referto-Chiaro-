import { z } from "zod";
import { fold, icsEscape } from "@/domain/famiglia/promemoria";
import type { Diario, DiarioSlug } from "./catalogo";
import { ATTIVITA, getAttivita, minutiEquivalenti, type Intensita as IntensitaMovimento } from "@/domain/movimento/attivita";

/**
 * Le voci dei diari (21/11/2026): una misura della pressione, una glicemia, un episodio di mal di testa (o la spunta
 * «oggi niente»). Le scrive la persona; il sito controlla solo che il numero sia plausibile (contro gli errori di
 * battitura) e ne calcola le medie. Nessuna soglia, nessun colore «alto» o «basso», nessun giudizio.
 */

export const MOMENTI_GLICEMIA = {
  digiuno: "A digiuno",
  "prima-pasto": "Prima di un pasto",
  "dopo-pasto": "2 ore dopo il pasto",
  sera: "Prima di dormire",
  altro: "Altro momento",
} as const;
export type MomentoGlicemia = keyof typeof MOMENTI_GLICEMIA;

export const INTENSITA = { lieve: "Lieve", media: "Media", forte: "Forte" } as const;
export type Intensita = keyof typeof INTENSITA;
export const INTENSITA_AIUTO: Record<Intensita, string> = {
  lieve: "Fai tutto",
  media: "Fai le cose a fatica",
  forte: "Ti fermi",
};

export const SINTOMI = { nausea: "Nausea", luce: "Fastidio per la luce", rumori: "Fastidio per i rumori", vista: "Disturbi della vista prima" } as const;
export type Sintomo = keyof typeof SINTOMI;

export const QUALITA_SONNO = { male: "Male", cosi: "Così così", bene: "Bene" } as const;
export type QualitaSonno = keyof typeof QUALITA_SONNO;

export const MOMENTI_RESPIRO = { mattina: "Mattina", sera: "Sera", altro: "Altro momento" } as const;
export type MomentoRespiro = keyof typeof MOMENTI_RESPIRO;

export interface DatiPressione {
  sys: number;
  dia: number;
  bpm: number | null;
}
export interface DatiGlicemia {
  mgdl: number;
  momento: MomentoGlicemia;
}
export interface DatiCefalea {
  tipo: "episodio" | "nessuno";
  intensita: Intensita | null;
  durataOre: number | null;
  sintomi: Sintomo[];
  farmaco: string | null;
}

/** Una notte: `at` è il mattino in cui si compila; gli orari sono «HH:MM». */
export interface DatiSonno {
  aLetto: string;
  inPiedi: string;
  addormentarsiMin: number | null;
  risvegli: number | null;
  qualita: QualitaSonno;
  /** 22/11/2026, sezione sonno: minuti svegli durante la notte, in tutto (facoltativo, una stima). */
  svegliMin?: number | null;
  /** 22/11/2026: ora del risveglio definitivo, se diversa da quella in cui ci si alza (facoltativo). */
  sveglia?: string | null;
}
export interface DatiPeso {
  kg: number;
}
export interface DatiRespiro {
  pef: number;
  momento: MomentoRespiro;
  /** Quante volte lo spray al bisogno dall'ultima voce (facoltativo). */
  spray: number | null;
}

/** 5/12/2026 («60 miglioramenti» 1.9): diario dell'intestino. Il tipo della scala di Bristol (1–7), gonfiore e dolore. */
export interface DatiIntestino {
  bristol: number;
  gonfiore: boolean;
  dolore: boolean;
}

/** La scala delle feci di Bristol, descritta in parole semplici (non giudica: la legge il medico). */
export const BRISTOL: Record<number, string> = {
  1: "Palline dure, separate",
  2: "A salsiccia, grumosa",
  3: "A salsiccia, con crepe",
  4: "Liscia e morbida",
  5: "Pezzi morbidi, bordi netti",
  6: "Pezzi molli, bordi sfrangiati",
  7: "Liquida",
};

/**
 * 11/12/2026 (sezione stress): il diario dello stress, una voce la sera. Quanto è stata pesante la giornata (0–10), come
 * si è dormito la notte prima, che cosa ha pesato, dove si è sentito nel corpo, che cosa si è fatto per sé. Il sito
 * conta e fa medie: non dice se lo stress è «alto».
 */
export const CAUSE_STRESS = { lavoro: "Lavoro o studio", famiglia: "Famiglia o relazioni", salute: "Salute", soldi: "Soldi", attesa: "Un'attesa (esame, risposta)", cura: "Assistere qualcuno", altro: "Altro" } as const;
export type CausaStress = keyof typeof CAUSE_STRESS;
export const CORPO_STRESS = { collo: "Collo e spalle", mascella: "Mascella", testa: "Mal di testa", pancia: "Stomaco o pancia", cuore: "Battito veloce", stanchezza: "Stanchezza" } as const;
export type CorpoStress = keyof typeof CORPO_STRESS;
export const GESTI_DIARIO_STRESS = { respiro: "Respiro", movimento: "Movimento", pausa: "Una pausa", persone: "Parlato con qualcuno", rilassamento: "Rilassamento", piacere: "Qualcosa che mi piace" } as const;
export type GestoStress = keyof typeof GESTI_DIARIO_STRESS;

export interface DatiStress {
  /** Quanto è stata pesante la giornata, da 0 (per niente) a 10 (moltissimo). */
  livello: number;
  /** Come si è dormito la notte prima (facoltativo). */
  sonno: QualitaSonno | null;
  cause: CausaStress[];
  corpo: CorpoStress[];
  gesti: GestoStress[];
}

/**
 * 12/12/2026 (sezione movimento): il diario del movimento. Una voce per ogni attività: che cosa, quanti minuti, con che
 * intensità (dal test del parlare), quanta fatica (0–10, facoltativa), come ti senti dopo, i passi del giorno se li
 * conti. Il sito somma e conta: non dice se ti muovi «abbastanza» e non calcola calorie.
 */
export const DOPO_MOVIMENTO = { meglio: "Meglio di prima", uguale: "Come prima", peggio: "Più stanco o con fastidi" } as const;
export type DopoMovimento = keyof typeof DOPO_MOVIMENTO;
export const ATTIVITA_ID = ATTIVITA.map((a) => a.id) as [string, ...string[]];

export interface DatiMovimento {
  /** Id dell'attività in src/domain/movimento/attivita.ts. */
  attivita: string;
  minuti: number;
  intensita: IntensitaMovimento;
  /** Fatica percepita da 0 a 10 (facoltativa). */
  fatica: number | null;
  dopo: DopoMovimento | null;
  /** Passi del giorno, se la persona li conta (facoltativi). */
  passi: number | null;
}

export type VoceDiario =
  | { id: string; profileId: string | null; diario: "pressione"; at: string; dati: DatiPressione; note: string | null; createdAt: string }
  | { id: string; profileId: string | null; diario: "glicemia"; at: string; dati: DatiGlicemia; note: string | null; createdAt: string }
  | { id: string; profileId: string | null; diario: "cefalea"; at: string; dati: DatiCefalea; note: string | null; createdAt: string }
  | { id: string; profileId: string | null; diario: "sonno"; at: string; dati: DatiSonno; note: string | null; createdAt: string }
  | { id: string; profileId: string | null; diario: "peso"; at: string; dati: DatiPeso; note: string | null; createdAt: string }
  | { id: string; profileId: string | null; diario: "respiro"; at: string; dati: DatiRespiro; note: string | null; createdAt: string }
  | { id: string; profileId: string | null; diario: "intestino"; at: string; dati: DatiIntestino; note: string | null; createdAt: string }
  | { id: string; profileId: string | null; diario: "stress"; at: string; dati: DatiStress; note: string | null; createdAt: string }
  | { id: string; profileId: string | null; diario: "movimento"; at: string; dati: DatiMovimento; note: string | null; createdAt: string };

/** «2026-11-21T07:32»: data e ora locali di chi misura (il mattino resta mattino anche in viaggio). */
export const AT_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

const base = {
  profileId: z.string().max(64).nullable().optional(),
  at: z.string().regex(AT_RE, "Data o ora non valida."),
  note: z.string().trim().max(200, "Al massimo 200 caratteri.").nullable().optional(),
};

/** Limiti contro gli errori di battitura (non sono soglie cliniche: qualsiasi numero vero ci sta). */
export const LIMITI = {
  sys: [60, 280],
  dia: [30, 180],
  bpm: [25, 240],
  mgdl: [15, 700],
  durataOre: [0, 168],
  addormentarsiMin: [0, 600],
  risvegli: [0, 30],
  svegliMin: [0, 720],
  kg: [20, 350],
  pef: [50, 900],
  spray: [0, 30],
} as const;

export const ORA_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
/** Minuti tra due orari, passando la mezzanotte se serve: 23:30 → 07:00 fa 450. */
export function minutiTra(da: string, a: string): number {
  const m = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
  return (m(a) - m(da) + 1440) % 1440;
}
const msgNumero = "Controlla il numero: sembra un errore di battitura.";

export const VoceInputSchema = z.discriminatedUnion("diario", [
  z
    .object({
      diario: z.literal("pressione"),
      ...base,
      dati: z
        .object({
          sys: z.number().int().min(LIMITI.sys[0], msgNumero).max(LIMITI.sys[1], msgNumero),
          dia: z.number().int().min(LIMITI.dia[0], msgNumero).max(LIMITI.dia[1], msgNumero),
          bpm: z.number().int().min(LIMITI.bpm[0], msgNumero).max(LIMITI.bpm[1], msgNumero).nullable().optional(),
        })
        .strict()
        .refine((d) => d.sys > d.dia, "La massima deve essere più alta della minima: forse sono invertite?"),
    })
    .strict(),
  z
    .object({
      diario: z.literal("glicemia"),
      ...base,
      dati: z
        .object({
          mgdl: z.number().int().min(LIMITI.mgdl[0], msgNumero).max(LIMITI.mgdl[1], msgNumero),
          momento: z.enum(Object.keys(MOMENTI_GLICEMIA) as [MomentoGlicemia, ...MomentoGlicemia[]]),
        })
        .strict(),
    })
    .strict(),
  z
    .object({
      diario: z.literal("cefalea"),
      ...base,
      dati: z
        .object({
          tipo: z.enum(["episodio", "nessuno"]),
          intensita: z.enum(["lieve", "media", "forte"]).nullable().optional(),
          durataOre: z.number().min(LIMITI.durataOre[0]).max(LIMITI.durataOre[1], "Al massimo una settimana.").nullable().optional(),
          sintomi: z.array(z.enum(Object.keys(SINTOMI) as [Sintomo, ...Sintomo[]])).max(4).optional(),
          farmaco: z.string().trim().max(60, "Al massimo 60 caratteri.").nullable().optional(),
        })
        .strict()
        .refine((d) => d.tipo === "nessuno" || d.intensita, "Scegli quanto era forte."),
    })
    .strict(),
  z
    .object({
      diario: z.literal("sonno"),
      ...base,
      dati: z
        .object({
          aLetto: z.string().regex(ORA_RE, "Ora non valida."),
          inPiedi: z.string().regex(ORA_RE, "Ora non valida."),
          addormentarsiMin: z.number().int().min(LIMITI.addormentarsiMin[0]).max(LIMITI.addormentarsiMin[1], msgNumero).nullable().optional(),
          risvegli: z.number().int().min(LIMITI.risvegli[0]).max(LIMITI.risvegli[1], msgNumero).nullable().optional(),
          qualita: z.enum(Object.keys(QUALITA_SONNO) as [QualitaSonno, ...QualitaSonno[]]),
          svegliMin: z.number().int().min(LIMITI.svegliMin[0]).max(LIMITI.svegliMin[1], msgNumero).nullable().optional(),
          sveglia: z.string().regex(ORA_RE, "Ora non valida.").nullable().optional(),
        })
        .strict()
        .refine((d) => {
          const t = minutiTra(d.aLetto, d.inPiedi);
          return t >= 60 && t <= 18 * 60;
        }, "Controlla i due orari: tra l'ora in cui sei andato a letto e quella in cui ti sei alzato ci sono meno di un'ora o più di 18.")
        .refine((d) => !d.sveglia || minutiTra(d.aLetto, d.sveglia) <= minutiTra(d.aLetto, d.inPiedi), "L'ora del risveglio deve stare tra quella in cui sei andato a letto e quella in cui ti sei alzato.")
        .refine(
          (d) => sonnoStimato(d) !== null || d.addormentarsiMin == null || d.svegliMin == null,
          "Minuti per addormentarti e minuti svegli insieme superano il tempo a letto: controlla i numeri.",
        ),
    })
    .strict(),
  z
    .object({
      diario: z.literal("peso"),
      ...base,
      dati: z
        .object({
          kg: z.number().min(LIMITI.kg[0], msgNumero).max(LIMITI.kg[1], msgNumero),
        })
        .strict(),
    })
    .strict(),
  z
    .object({
      diario: z.literal("respiro"),
      ...base,
      dati: z
        .object({
          pef: z.number().int().min(LIMITI.pef[0], msgNumero).max(LIMITI.pef[1], msgNumero),
          momento: z.enum(Object.keys(MOMENTI_RESPIRO) as [MomentoRespiro, ...MomentoRespiro[]]),
          spray: z.number().int().min(LIMITI.spray[0]).max(LIMITI.spray[1], msgNumero).nullable().optional(),
        })
        .strict(),
    })
    .strict(),
  z
    .object({
      diario: z.literal("intestino"),
      ...base,
      dati: z
        .object({
          bristol: z.number().int().min(1, "Scegli un tipo da 1 a 7.").max(7, "Scegli un tipo da 1 a 7."),
          gonfiore: z.boolean().optional(),
          dolore: z.boolean().optional(),
        })
        .strict(),
    })
    .strict(),
  z
    .object({
      diario: z.literal("stress"),
      ...base,
      dati: z
        .object({
          livello: z.number().int().min(0, "Scegli da 0 a 10.").max(10, "Scegli da 0 a 10."),
          sonno: z.enum(["male", "cosi", "bene"]).nullable().optional(),
          cause: z.array(z.enum(Object.keys(CAUSE_STRESS) as [CausaStress, ...CausaStress[]])).max(7).optional(),
          corpo: z.array(z.enum(Object.keys(CORPO_STRESS) as [CorpoStress, ...CorpoStress[]])).max(6).optional(),
          gesti: z.array(z.enum(Object.keys(GESTI_DIARIO_STRESS) as [GestoStress, ...GestoStress[]])).max(6).optional(),
        })
        .strict(),
    })
    .strict(),
  z
    .object({
      diario: z.literal("movimento"),
      ...base,
      dati: z
        .object({
          attivita: z.enum(ATTIVITA_ID, { message: "Scegli un'attività dall'elenco." }),
          minuti: z.number().int().min(1, "Almeno un minuto.").max(600, "Al massimo 600 minuti: controlla il numero."),
          intensita: z.enum(["leggera", "moderata", "intensa"]).optional(),
          fatica: z.number().int().min(0, "Scegli da 0 a 10.").max(10, "Scegli da 0 a 10.").nullable().optional(),
          dopo: z.enum(["meglio", "uguale", "peggio"]).nullable().optional(),
          passi: z.number().int().min(0).max(100000, "Al massimo 100.000 passi: controlla il numero.").nullable().optional(),
        })
        .strict(),
    })
    .strict()
]);
export type VoceInput = z.infer<typeof VoceInputSchema>;

/** I dati come si salvano: campi facoltativi a null, sintomi in ordine fisso, niente campi di un episodio nella spunta «niente». */
export type NuovaVoce = VoceDiario extends infer V ? (V extends VoceDiario ? Omit<V, "id" | "createdAt"> : never) : never;

export function normalizza(input: VoceInput): NuovaVoce {
  const note = input.note?.trim() || null;
  const profileId = input.profileId ?? null;
  if (input.diario === "pressione") return { diario: "pressione", at: input.at, profileId, note, dati: { sys: input.dati.sys, dia: input.dati.dia, bpm: input.dati.bpm ?? null } };
  if (input.diario === "glicemia") return { diario: "glicemia", at: input.at, profileId, note, dati: { mgdl: input.dati.mgdl, momento: input.dati.momento } };
  if (input.diario === "sonno")
    return {
      diario: "sonno",
      at: input.at,
      profileId,
      note,
      dati: {
        aLetto: input.dati.aLetto,
        inPiedi: input.dati.inPiedi,
        addormentarsiMin: input.dati.addormentarsiMin ?? null,
        risvegli: input.dati.risvegli ?? null,
        qualita: input.dati.qualita,
        svegliMin: input.dati.svegliMin ?? null,
        sveglia: input.dati.sveglia ?? null,
      },
    };
  if (input.diario === "peso") return { diario: "peso", at: input.at, profileId, note, dati: { kg: Math.round(input.dati.kg * 10) / 10 } };
  if (input.diario === "intestino") return { diario: "intestino", at: input.at, profileId, note, dati: { bristol: input.dati.bristol, gonfiore: input.dati.gonfiore ?? false, dolore: input.dati.dolore ?? false } };
  if (input.diario === "respiro") return { diario: "respiro", at: input.at, profileId, note, dati: { pef: input.dati.pef, momento: input.dati.momento, spray: input.dati.spray ?? null } };
  if (input.diario === "movimento") {
    const a = getAttivita(input.dati.attivita);
    return {
      diario: "movimento",
      at: input.at,
      profileId,
      note,
      dati: {
        attivita: input.dati.attivita,
        minuti: input.dati.minuti,
        intensita: input.dati.intensita ?? a?.intensita ?? "moderata",
        fatica: input.dati.fatica ?? null,
        dopo: input.dati.dopo ?? null,
        passi: input.dati.passi ?? null,
      },
    };
  }
  if (input.diario === "stress") {
    const ordine = <K extends string>(xs: K[] | undefined, chiavi: Record<K, string>) => (Object.keys(chiavi) as K[]).filter((k) => xs?.includes(k));
    return {
      diario: "stress",
      at: input.at,
      profileId,
      note,
      dati: { livello: input.dati.livello, sonno: input.dati.sonno ?? null, cause: ordine(input.dati.cause, CAUSE_STRESS), corpo: ordine(input.dati.corpo, CORPO_STRESS), gesti: ordine(input.dati.gesti, GESTI_DIARIO_STRESS) },
    };
  }
  const d = input.dati;
  const dati: DatiCefalea =
    d.tipo === "nessuno"
      ? { tipo: "nessuno", intensita: null, durataOre: null, sintomi: [], farmaco: null }
      : {
          tipo: "episodio",
          intensita: d.intensita ?? null,
          durataOre: d.durataOre ?? null,
          sintomi: (Object.keys(SINTOMI) as Sintomo[]).filter((s) => d.sintomi?.includes(s)),
          farmaco: d.farmaco?.trim() || null,
        };
  return { diario: "cefalea", at: input.at, profileId, note, dati };
}

/** La data e l'ora devono essere vere, non nel futuro (oltre un'ora di tolleranza) e non più vecchie di due anni. */
export function isPlausibleAt(at: string, now = new Date()): boolean {
  if (!AT_RE.test(at)) return false;
  const d = new Date(`${at}:00`);
  if (Number.isNaN(d.getTime())) return false;
  const [y, m, day] = at.slice(0, 10).split("-").map(Number);
  if (d.getFullYear() !== y || d.getMonth() + 1 !== m || d.getDate() !== day) return false;
  return d.getTime() <= now.getTime() + 3600_000 && d.getTime() >= now.getTime() - 2 * 366 * 864e5;
}

/** Adesso, nel formato delle voci (ora locale del dispositivo). */
export function nowAt(now = new Date()): string {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export function dayOf(at: string) {
  return at.slice(0, 10);
}

/** Mattina fino alle 12, sera dalle 17: come chiede il protocollo della pressione a casa. */
export function fascia(at: string): "mattina" | "giorno" | "sera" {
  const h = Number(at.slice(11, 13));
  if (h < 12) return "mattina";
  if (h >= 17) return "sera";
  return "giorno";
}

const GIORNI = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"];
const MESI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
/** «sab 21 nov» */
export function giornoBreve(day: string): string {
  const d = new Date(`${day}T12:00:00Z`);
  return `${GIORNI[d.getUTCDay()]} ${d.getUTCDate()} ${MESI[d.getUTCMonth()]}`;
}
/** «21/11/2026» */
export function dataIt(day: string): string {
  const [y, m, d] = day.split("-");
  return `${d}/${m}/${y}`;
}

export function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
}

const media = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

type Voce<K extends DiarioSlug> = Extract<VoceDiario, { diario: K }>;

export function ordina<T extends { at: string; createdAt: string }>(xs: T[]): T[] {
  return [...xs].sort((a, b) => (a.at === b.at ? a.createdAt.localeCompare(b.createdAt) : a.at.localeCompare(b.at)));
}

/** Le voci degli ultimi `giorni` giorni, oggi compreso. */
export function periodo<T extends { at: string }>(xs: T[], giorni: number, oggi: string): T[] {
  const dal = addDays(oggi, -(giorni - 1));
  return xs.filter((x) => dayOf(x.at) >= dal && dayOf(x.at) <= oggi);
}

export interface MediaPressione {
  sys: number;
  dia: number;
  n: number;
}
export interface RiepilogoPressione {
  dal: string | null;
  al: string | null;
  giorni: number;
  misure: number;
  /** Le linee guida escludono il primo giorno quando i giorni sono almeno 4. */
  senzaPrimoGiorno: boolean;
  totale: MediaPressione | null;
  mattina: MediaPressione | null;
  sera: MediaPressione | null;
  bpm: number | null;
}

function mediaP(xs: Voce<"pressione">[]): MediaPressione | null {
  if (!xs.length) return null;
  return { sys: media(xs.map((x) => x.dati.sys))!, dia: media(xs.map((x) => x.dati.dia))!, n: xs.length };
}

export function riepilogoPressione(all: VoceDiario[], giorni = 7, oggi = nowAt().slice(0, 10)): RiepilogoPressione {
  const xs = ordina(periodo(all.filter((x): x is Voce<"pressione"> => x.diario === "pressione"), giorni, oggi));
  const days = [...new Set(xs.map((x) => dayOf(x.at)))];
  const senzaPrimoGiorno = days.length >= 4;
  const usate = senzaPrimoGiorno ? xs.filter((x) => dayOf(x.at) !== days[0]) : xs;
  const bpm = usate.map((x) => x.dati.bpm).filter((b): b is number => b !== null);
  return {
    dal: days[0] ?? null,
    al: days[days.length - 1] ?? null,
    giorni: days.length,
    misure: xs.length,
    senzaPrimoGiorno,
    totale: mediaP(usate),
    mattina: mediaP(usate.filter((x) => fascia(x.at) === "mattina")),
    sera: mediaP(usate.filter((x) => fascia(x.at) === "sera")),
    bpm: media(bpm),
  };
}

export interface StatGlicemia {
  momento: MomentoGlicemia;
  n: number;
  media: number;
  min: number;
  max: number;
}
export interface RiepilogoGlicemia {
  dal: string | null;
  al: string | null;
  misure: number;
  perMomento: StatGlicemia[];
}

export function riepilogoGlicemia(all: VoceDiario[], giorni = 14, oggi = nowAt().slice(0, 10)): RiepilogoGlicemia {
  const xs = ordina(periodo(all.filter((x): x is Voce<"glicemia"> => x.diario === "glicemia"), giorni, oggi));
  const perMomento: StatGlicemia[] = [];
  for (const momento of Object.keys(MOMENTI_GLICEMIA) as MomentoGlicemia[]) {
    const v = xs.filter((x) => x.dati.momento === momento).map((x) => x.dati.mgdl);
    if (v.length) perMomento.push({ momento, n: v.length, media: media(v)!, min: Math.min(...v), max: Math.max(...v) });
  }
  return { dal: xs[0] ? dayOf(xs[0].at) : null, al: xs.length ? dayOf(xs[xs.length - 1].at) : null, misure: xs.length, perMomento };
}

export interface RiepilogoCefalea {
  dal: string;
  al: string;
  giorniPeriodo: number;
  /** Giorni con almeno una voce (episodio o «niente»): dicono quanto è completo il diario. */
  giorniSegnati: number;
  giorniConDolore: number;
  episodi: number;
  perIntensita: Record<Intensita, number>;
  giorniConFarmaco: number;
  durataMedia: number | null;
  /** Per il calendario: ogni giorno del periodo, con l'episodio più forte. */
  calendario: { day: string; stato: "vuoto" | "nessuno" | Intensita; farmaco: boolean }[];
}

const RANK: Record<Intensita, number> = { lieve: 1, media: 2, forte: 3 };

export function riepilogoCefalea(all: VoceDiario[], giorni = 30, oggi = nowAt().slice(0, 10)): RiepilogoCefalea {
  const xs = ordina(periodo(all.filter((x): x is Voce<"cefalea"> => x.diario === "cefalea"), giorni, oggi));
  const ep = xs.filter((x) => x.dati.tipo === "episodio");
  const perIntensita: Record<Intensita, number> = { lieve: 0, media: 0, forte: 0 };
  for (const x of ep) if (x.dati.intensita) perIntensita[x.dati.intensita]++;
  const dal = addDays(oggi, -(giorni - 1));
  const calendario: RiepilogoCefalea["calendario"] = [];
  for (let i = 0; i < giorni; i++) {
    const day = addDays(dal, i);
    const v = xs.filter((x) => dayOf(x.at) === day);
    const e = v.filter((x) => x.dati.tipo === "episodio" && x.dati.intensita);
    const worst = e.map((x) => x.dati.intensita!).sort((a, b) => RANK[b] - RANK[a])[0];
    calendario.push({ day, stato: worst ?? (v.length ? "nessuno" : "vuoto"), farmaco: e.some((x) => Boolean(x.dati.farmaco)) });
  }
  const durate = ep.map((x) => x.dati.durataOre).filter((d): d is number => d !== null);
  return {
    dal,
    al: oggi,
    giorniPeriodo: giorni,
    giorniSegnati: calendario.filter((c) => c.stato !== "vuoto").length,
    giorniConDolore: calendario.filter((c) => c.stato !== "vuoto" && c.stato !== "nessuno").length,
    episodi: ep.length,
    perIntensita,
    giorniConFarmaco: calendario.filter((c) => c.farmaco).length,
    durataMedia: durate.length ? Math.round((durate.reduce((a, b) => a + b, 0) / durate.length) * 10) / 10 : null,
    calendario,
  };
}

export interface RiepilogoSonno {
  dal: string | null;
  al: string | null;
  notti: number;
  /** Minuti medi a letto, dall'ora in cui si spegne la luce a quella in cui ci si alza. */
  aLettoMin: number | null;
  addormentarsiMin: number | null;
  risvegli: number | null;
  perQualita: Record<QualitaSonno, number>;
  /** Orari medi (in «HH:MM») di quando si va a letto e ci si alza. */
  oraLetto: string | null;
  oraInPiedi: string | null;
  /**
   * 22/11/2026, sezione sonno. Calcoli del Consensus Sleep Diary (Carney 2012), sulle sole notti con i numeri che
   * servono: sonno stimato = tempo a letto − minuti per addormentarsi − minuti svegli − tempo tra il risveglio e l'alzarsi;
   * efficienza = sonno stimato / tempo a letto. Sono descrizioni: il sito non dice se un numero va bene o no.
   */
  sonnoMin: number | null;
  efficienza: number | null;
  /** Notti su cui sono calcolati sonno ed efficienza. */
  nottiComplete: number;
  svegliMin: number | null;
  /** Quanto cambiano gli orari da una notte all'altra: deviazione standard in minuti (con almeno 4 notti). */
  variabilitaLetto: number | null;
  variabilitaInPiedi: number | null;
  /** Metà del tempo a letto nelle notti del fine settimana meno quella delle altre notti, in minuti (+ = più tardi). */
  scartoFineSettimana: number | null;
  /** Notti con più di 30 minuti per addormentarsi, e con più di 30 minuti svegli durante la notte. */
  nottiAddormentarsiOltre30: number;
  nottiSvegliOltre30: number;
}

/**
 * Sonno stimato di una notte, in minuti, oppure null se mancano i numeri o non tornano. Il risveglio definitivo, se
 * scritto, conta come fine del sonno.
 */
export function sonnoStimato(d: { aLetto: string; inPiedi: string; addormentarsiMin?: number | null; svegliMin?: number | null; sveglia?: string | null }): number | null {
  if (d.addormentarsiMin == null || d.svegliMin == null) return null;
  const letto = minutiTra(d.aLetto, d.inPiedi);
  const coda = d.sveglia ? minutiTra(d.sveglia, d.inPiedi) : 0;
  const s = letto - d.addormentarsiMin - d.svegliMin - (coda > letto ? 0 : coda);
  return s > 0 ? s : null;
}

/** Efficienza del sonno di una notte, in percentuale intera. */
export function efficienzaNotte(d: DatiSonno): number | null {
  const s = sonnoStimato(d);
  return s === null ? null : Math.round((s / minutiTra(d.aLetto, d.inPiedi)) * 100);
}

/** Deviazione standard di orari attorno a un perno (minuti), con almeno 4 valori. */
function variabilita(ore: string[], perno: number): number | null {
  if (ore.length < 4) return null;
  const m = ore.map((h) => (Number(h.slice(0, 2)) * 60 + Number(h.slice(3)) - perno + 1440) % 1440);
  const avg = m.reduce((a, b) => a + b, 0) / m.length;
  return Math.round(Math.sqrt(m.reduce((a, b) => a + (b - avg) ** 2, 0) / m.length));
}

/** Il «mattino» è sabato o domenica: la notte prima è del fine settimana. */
const mattinoFestivo = (day: string) => {
  const g = new Date(`${day}T12:00:00Z`).getUTCDay();
  return g === 0 || g === 6;
};

/** Media di orari attorno alla mezzanotte: 23:30 e 00:30 fanno 00:00, non 12:00. */
function oraMedia(ore: string[], perno: number): string | null {
  if (!ore.length) return null;
  const m = ore.map((h) => (Number(h.slice(0, 2)) * 60 + Number(h.slice(3)) - perno + 1440) % 1440);
  const avg = (Math.round(m.reduce((a, b) => a + b, 0) / m.length) + perno) % 1440;
  return `${String(Math.floor(avg / 60)).padStart(2, "0")}:${String(avg % 60).padStart(2, "0")}`;
}

export function riepilogoSonno(all: VoceDiario[], giorni = 14, oggi = nowAt().slice(0, 10)): RiepilogoSonno {
  const xs = ordina(periodo(all.filter((x): x is Voce<"sonno"> => x.diario === "sonno"), giorni, oggi));
  const perQualita: Record<QualitaSonno, number> = { male: 0, cosi: 0, bene: 0 };
  for (const x of xs) perQualita[x.dati.qualita]++;
  const nn = <T,>(v: (T | null)[]) => v.filter((n): n is T => n !== null);
  return {
    dal: xs[0] ? dayOf(xs[0].at) : null,
    al: xs.length ? dayOf(xs[xs.length - 1].at) : null,
    notti: xs.length,
    aLettoMin: media(xs.map((x) => minutiTra(x.dati.aLetto, x.dati.inPiedi))),
    addormentarsiMin: media(nn(xs.map((x) => x.dati.addormentarsiMin))),
    risvegli: (() => {
      const r = nn(xs.map((x) => x.dati.risvegli));
      return r.length ? Math.round((r.reduce((a, b) => a + b, 0) / r.length) * 10) / 10 : null;
    })(),
    perQualita,
    // Il perno a mezzogiorno per l'ora di andare a letto, a mezzanotte per quella di alzarsi.
    oraLetto: oraMedia(xs.map((x) => x.dati.aLetto), 720),
    oraInPiedi: oraMedia(xs.map((x) => x.dati.inPiedi), 0),
    ...calcoliSonno(xs),
  };
}

function calcoliSonno(xs: Voce<"sonno">[]) {
  const complete = xs.filter((x) => sonnoStimato(x.dati) !== null);
  const sonno = complete.map((x) => sonnoStimato(x.dati)!);
  const lettoComplete = complete.map((x) => minutiTra(x.dati.aLetto, x.dati.inPiedi));
  const sv = xs.map((x) => x.dati.svegliMin).filter((n): n is number => n != null);
  // Punto di mezzo del tempo a letto, in minuti dalle 12:00 del giorno prima (così le notti si confrontano).
  const mezzo = (x: Voce<"sonno">) => ((Number(x.dati.aLetto.slice(0, 2)) * 60 + Number(x.dati.aLetto.slice(3)) - 720 + 1440) % 1440) + minutiTra(x.dati.aLetto, x.dati.inPiedi) / 2;
  const fs = xs.filter((x) => mattinoFestivo(dayOf(x.at))).map(mezzo);
  const fer = xs.filter((x) => !mattinoFestivo(dayOf(x.at))).map(mezzo);
  const avg = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
  return {
    sonnoMin: media(sonno),
    efficienza: complete.length ? Math.round((sonno.reduce((a, b) => a + b, 0) / lettoComplete.reduce((a, b) => a + b, 0)) * 100) : null,
    nottiComplete: complete.length,
    svegliMin: media(sv),
    variabilitaLetto: variabilita(xs.map((x) => x.dati.aLetto), 720),
    variabilitaInPiedi: variabilita(xs.map((x) => x.dati.inPiedi), 0),
    scartoFineSettimana: fs.length >= 2 && fer.length >= 3 ? Math.round(avg(fs) - avg(fer)) : null,
    nottiAddormentarsiOltre30: xs.filter((x) => (x.dati.addormentarsiMin ?? 0) > 30).length,
    nottiSvegliOltre30: xs.filter((x) => (x.dati.svegliMin ?? 0) > 30).length,
  };
}

/** «+1 h 10 min», «−25 min», «uguale». */
export function scartoBreve(min: number): string {
  if (Math.abs(min) < 5) return "uguale";
  return `${min > 0 ? "+" : "−"}${oreMinuti(Math.abs(min))}`;
}

/** «più tardi di 1 h 10 min», «più presto di 25 min», «circa uguale». */
export function scartoTesto(min: number): string {
  if (Math.abs(min) < 5) return "circa uguale";
  return `${min > 0 ? "più tardi" : "più presto"} di ${oreMinuti(Math.abs(min))}`;
}

/** «7 h 30 min» */
export function oreMinuti(min: number): string {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export interface RiepilogoPeso {
  dal: string | null;
  al: string | null;
  misure: number;
  giorni: number;
  primo: number | null;
  ultimo: number | null;
  /** Ultimo meno primo, in kg con un decimale. */
  differenza: number | null;
  media: number | null;
  /** Ultimo meno l'ultima misura di tre giorni prima (se c'è). */
  in3Giorni: number | null;
}

const kg1 = (n: number) => Math.round(n * 10) / 10;

export function riepilogoPeso(all: VoceDiario[], giorni = 30, oggi = nowAt().slice(0, 10)): RiepilogoPeso {
  const xs = ordina(periodo(all.filter((x): x is Voce<"peso"> => x.diario === "peso"), giorni, oggi));
  const first = xs[0];
  const last = xs[xs.length - 1];
  let in3: number | null = null;
  if (last) {
    const giorno = addDays(dayOf(last.at), -3);
    const prima = xs.filter((x) => dayOf(x.at) === giorno);
    if (prima.length) in3 = kg1(last.dati.kg - prima[prima.length - 1].dati.kg);
  }
  return {
    dal: first ? dayOf(first.at) : null,
    al: last ? dayOf(last.at) : null,
    misure: xs.length,
    giorni: new Set(xs.map((x) => dayOf(x.at))).size,
    primo: first?.dati.kg ?? null,
    ultimo: last?.dati.kg ?? null,
    differenza: first && last ? kg1(last.dati.kg - first.dati.kg) : null,
    media: xs.length ? kg1(xs.reduce((a, x) => a + x.dati.kg, 0) / xs.length) : null,
    in3Giorni: in3,
  };
}

/** «72,4 kg», «+0,6 kg», «−1,2 kg» */
export function kgTesto(n: number, segno = false): string {
  const s = Math.abs(n).toFixed(1).replace(".", ",");
  if (!segno) return `${n < 0 ? "−" : ""}${s} kg`;
  return `${n > 0 ? "+" : n < 0 ? "−" : "±"}${s} kg`;
}

export interface RiepilogoRespiro {
  dal: string | null;
  al: string | null;
  misure: number;
  mattina: { media: number; n: number } | null;
  sera: { media: number; n: number } | null;
  max: number | null;
  min: number | null;
  giorniConSpray: number;
  sprayTotale: number;
}

export function riepilogoRespiro(all: VoceDiario[], giorni = 14, oggi = nowAt().slice(0, 10)): RiepilogoRespiro {
  const xs = ordina(periodo(all.filter((x): x is Voce<"respiro"> => x.diario === "respiro"), giorni, oggi));
  const di = (m: MomentoRespiro) => {
    const v = xs.filter((x) => x.dati.momento === m).map((x) => x.dati.pef);
    return v.length ? { media: media(v)!, n: v.length } : null;
  };
  const conSpray = xs.filter((x) => (x.dati.spray ?? 0) > 0);
  const pef = xs.map((x) => x.dati.pef);
  return {
    dal: xs[0] ? dayOf(xs[0].at) : null,
    al: xs.length ? dayOf(xs[xs.length - 1].at) : null,
    misure: xs.length,
    mattina: di("mattina"),
    sera: di("sera"),
    max: pef.length ? Math.max(...pef) : null,
    min: pef.length ? Math.min(...pef) : null,
    giorniConSpray: new Set(conSpray.map((x) => dayOf(x.at))).size,
    sprayTotale: conSpray.reduce((a, x) => a + (x.dati.spray ?? 0), 0),
  };
}

export interface RiepilogoIntestino {
  dal: string | null;
  al: string | null;
  /** Evacuazioni scritte nel periodo. */
  volte: number;
  giorni: number;
  /** Media al giorno, sui giorni compilati (un decimale). */
  alGiorno: number | null;
  /** Quante volte per gruppo della scala: 1–2, 3–5, 6–7. */
  perGruppo: { duri: number; medi: number; molli: number };
  giorniGonfiore: number;
  giorniDolore: number;
}

export function riepilogoIntestino(all: VoceDiario[], giorni = 14, oggi = nowAt().slice(0, 10)): RiepilogoIntestino {
  const xs = ordina(periodo(all.filter((x): x is Voce<"intestino"> => x.diario === "intestino"), giorni, oggi));
  const gg = new Set(xs.map((x) => dayOf(x.at))).size;
  return {
    dal: xs[0] ? dayOf(xs[0].at) : null,
    al: xs.length ? dayOf(xs[xs.length - 1].at) : null,
    volte: xs.length,
    giorni: gg,
    alGiorno: gg ? Math.round((xs.length / gg) * 10) / 10 : null,
    perGruppo: {
      duri: xs.filter((x) => x.dati.bristol <= 2).length,
      medi: xs.filter((x) => x.dati.bristol >= 3 && x.dati.bristol <= 5).length,
      molli: xs.filter((x) => x.dati.bristol >= 6).length,
    },
    giorniGonfiore: new Set(xs.filter((x) => x.dati.gonfiore).map((x) => dayOf(x.at))).size,
    giorniDolore: new Set(xs.filter((x) => x.dati.dolore).map((x) => dayOf(x.at))).size,
  };
}

export interface RiepilogoStress {
  dal: string | null;
  al: string | null;
  /** Sere compilate (una voce per giorno: se ce ne sono due, conta l'ultima). */
  giorni: number;
  /** Media della pesantezza, un decimale. */
  media: number | null;
  /** Giorni con pesantezza da 7 in su. */
  giorniPesanti: number;
  /** Media della prima e della seconda metà del periodo compilato, per vedere l'andamento (null se pochi giorni). */
  primaMeta: number | null;
  secondaMeta: number | null;
  /** Quante volte ogni causa, ogni segno nel corpo e ogni gesto, dal più frequente. */
  cause: { k: CausaStress; n: number }[];
  corpo: { k: CorpoStress; n: number }[];
  gesti: { k: GestoStress; n: number }[];
  /** Giorni con almeno un gesto per sé. */
  giorniConGesto: number;
  nottiMale: number;
}

const media1 = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);
function conteggi<K extends string>(xs: K[][], chiavi: Record<K, string>): { k: K; n: number }[] {
  return (Object.keys(chiavi) as K[]).map((k) => ({ k, n: xs.filter((x) => x.includes(k)).length })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n);
}

export function riepilogoStress(all: VoceDiario[], giorni = 14, oggi = nowAt().slice(0, 10)): RiepilogoStress {
  const xs = ordina(periodo(all.filter((x): x is Voce<"stress"> => x.diario === "stress"), giorni, oggi));
  // Una voce per giorno: l'ultima scritta.
  const perGiorno = new Map<string, Voce<"stress">>();
  for (const x of xs) perGiorno.set(dayOf(x.at), x);
  const gg = [...perGiorno.values()];
  const liv = gg.map((x) => x.dati.livello);
  const meta = Math.floor(liv.length / 2);
  return {
    dal: gg[0] ? dayOf(gg[0].at) : null,
    al: gg.length ? dayOf(gg[gg.length - 1].at) : null,
    giorni: gg.length,
    media: media1(liv),
    giorniPesanti: liv.filter((n) => n >= 7).length,
    primaMeta: liv.length >= 6 ? media1(liv.slice(0, meta)) : null,
    secondaMeta: liv.length >= 6 ? media1(liv.slice(liv.length - meta)) : null,
    cause: conteggi(gg.map((x) => x.dati.cause), CAUSE_STRESS),
    corpo: conteggi(gg.map((x) => x.dati.corpo), CORPO_STRESS),
    gesti: conteggi(gg.map((x) => x.dati.gesti), GESTI_DIARIO_STRESS),
    giorniConGesto: gg.filter((x) => x.dati.gesti.length > 0).length,
    nottiMale: gg.filter((x) => x.dati.sonno === "male").length,
  };
}

export interface SettimanaMovimentoDiario {
  /** Lunedì della settimana, «AAAA-MM-GG». */
  lunedi: string;
  /** Minuti che entrano nei 150 (intensi doppi, leggeri fuori). */
  minuti150: number;
  /** Tutti i minuti, leggeri compresi. */
  minutiTutti: number;
  giorniForza: number;
  giorniEquilibrio: number;
}

export interface RiepilogoMovimento {
  dal: string | null;
  al: string | null;
  /** Giorni con almeno un'attività. */
  giorniAttivi: number;
  voci: number;
  /** Settimane (da lunedì) toccate dal periodo, dalla più vecchia. */
  settimane: SettimanaMovimentoDiario[];
  /** Settimane intere arrivate a 150 minuti. */
  settimaneA150: number;
  mediaFatica: number | null;
  /** Media dei passi nei giorni in cui sono stati scritti (l'ultimo valore del giorno). */
  mediaPassi: number | null;
  giorniPassi: number;
  /** Le attività più fatte, per minuti. */
  attivita: { id: string; nome: string; minuti: number; volte: number }[];
  dopo: { k: DopoMovimento; n: number }[];
}

/** Il lunedì della settimana di un giorno «AAAA-MM-GG». */
export function lunediDi(day: string): string {
  const d = new Date(`${day}T12:00:00Z`);
  const dow = (d.getUTCDay() + 6) % 7;
  return addDays(day, -dow);
}

export function riepilogoMovimento(all: VoceDiario[], giorni = 28, oggi = nowAt().slice(0, 10)): RiepilogoMovimento {
  const xs = ordina(periodo(all.filter((x): x is Voce<"movimento"> => x.diario === "movimento"), giorni, oggi));
  const sett = new Map<string, { m150: number; tutti: number; forza: Set<string>; eq: Set<string> }>();
  const perAtt = new Map<string, { minuti: number; volte: number }>();
  const passiGiorno = new Map<string, number>();
  const giorniSet = new Set<string>();
  const fatiche: number[] = [];
  const dopo: DopoMovimento[] = [];
  for (const x of xs) {
    const day = dayOf(x.at);
    giorniSet.add(day);
    const l = lunediDi(day);
    const s = sett.get(l) ?? { m150: 0, tutti: 0, forza: new Set<string>(), eq: new Set<string>() };
    s.m150 += minutiEquivalenti(x.dati.intensita, x.dati.minuti);
    s.tutti += x.dati.minuti;
    const a = getAttivita(x.dati.attivita);
    if (a?.forza) s.forza.add(day);
    if (a?.equilibrio) s.eq.add(day);
    sett.set(l, s);
    const p = perAtt.get(x.dati.attivita) ?? { minuti: 0, volte: 0 };
    perAtt.set(x.dati.attivita, { minuti: p.minuti + x.dati.minuti, volte: p.volte + 1 });
    if (x.dati.passi !== null) passiGiorno.set(day, x.dati.passi);
    if (x.dati.fatica !== null) fatiche.push(x.dati.fatica);
    if (x.dati.dopo) dopo.push(x.dati.dopo);
  }
  const settimane = [...sett.entries()]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([lunedi, s]) => ({ lunedi, minuti150: s.m150, minutiTutti: s.tutti, giorniForza: s.forza.size, giorniEquilibrio: s.eq.size }));
  const lunediOggi = lunediDi(oggi);
  const dal = addDays(oggi, -(giorni - 1));
  const intere = settimane.filter((s) => s.lunedi >= dal && s.lunedi < lunediOggi);
  const passi = [...passiGiorno.values()];
  return {
    dal: xs[0] ? dayOf(xs[0].at) : null,
    al: xs.length ? dayOf(xs[xs.length - 1].at) : null,
    giorniAttivi: giorniSet.size,
    voci: xs.length,
    settimane,
    settimaneA150: intere.filter((s) => s.minuti150 >= 150).length,
    mediaFatica: media1(fatiche),
    mediaPassi: passi.length ? Math.round(passi.reduce((a, b) => a + b, 0) / passi.length / 10) * 10 : null,
    giorniPassi: passi.length,
    attivita: [...perAtt.entries()]
      .map(([id, v]) => ({ id, nome: getAttivita(id)?.nome ?? id, ...v }))
      .sort((a, b) => b.minuti - a.minuti),
    dopo: (Object.keys(DOPO_MOVIMENTO) as DopoMovimento[]).map((k) => ({ k, n: dopo.filter((d) => d === k).length })).filter((x) => x.n > 0),
  };
}

/** «6,5»: i decimali come si scrivono in italiano. */
export const virgola = (n: number) => String(n).replace(".", ",");

/** La voce in una riga, per gli elenchi e il foglio: «128/82 · 66 battiti», «104 mg/dL · a digiuno», «Forte · 4 ore». */
export function rigaVoce(v: VoceDiario): string {
  if (v.diario === "pressione") return `${v.dati.sys}/${v.dati.dia}${v.dati.bpm ? ` · ${v.dati.bpm} battiti` : ""}`;
  if (v.diario === "glicemia") return `${v.dati.mgdl} mg/dL · ${MOMENTI_GLICEMIA[v.dati.momento].toLowerCase()}`;
  if (v.diario === "sonno") {
    const p = [`A letto ${v.dati.aLetto}, in piedi ${v.dati.inPiedi}`, QUALITA_SONNO[v.dati.qualita].toLowerCase()];
    if (v.dati.addormentarsiMin !== null) p.push(`${v.dati.addormentarsiMin} min per addormentarsi`);
    if (v.dati.risvegli !== null) p.push(v.dati.risvegli === 1 ? "1 risveglio" : `${v.dati.risvegli} risvegli`);
    if (v.dati.svegliMin != null) p.push(`${v.dati.svegliMin} min svegli di notte`);
    if (v.dati.sveglia) p.push(`sveglio dalle ${v.dati.sveglia}`);
    return p.join(" · ");
  }
  if (v.diario === "peso") return kgTesto(v.dati.kg);
  if (v.diario === "intestino") {
    const p = [`Tipo ${v.dati.bristol} · ${BRISTOL[v.dati.bristol]!.toLowerCase()}`];
    if (v.dati.gonfiore) p.push("gonfiore");
    if (v.dati.dolore) p.push("dolore alla pancia");
    return p.join(" · ");
  }
  if (v.diario === "movimento") {
    const a = getAttivita(v.dati.attivita);
    const p = [`${a?.nome ?? v.dati.attivita} · ${v.dati.minuti} min`, `intensità ${v.dati.intensita}`];
    if (v.dati.fatica !== null) p.push(`fatica ${v.dati.fatica} su 10`);
    if (v.dati.passi !== null) p.push(`${v.dati.passi.toLocaleString("it-IT")} passi nel giorno`);
    return p.join(" · ");
  }
  if (v.diario === "stress") {
    const p = [`Pesantezza ${v.dati.livello} su 10`];
    if (v.dati.cause.length) p.push(v.dati.cause.map((c) => CAUSE_STRESS[c].toLowerCase()).join(", "));
    if (v.dati.gesti.length) p.push(`fatto: ${v.dati.gesti.map((g) => GESTI_DIARIO_STRESS[g].toLowerCase()).join(", ")}`);
    return p.join(" · ");
  }
  if (v.diario === "respiro") {
    const p = [`${v.dati.pef} L/min`, MOMENTI_RESPIRO[v.dati.momento].toLowerCase()];
    if (v.dati.spray) p.push(`spray al bisogno ${v.dati.spray} ${v.dati.spray === 1 ? "volta" : "volte"}`);
    return p.join(" · ");
  }
  if (v.dati.tipo === "nessuno") return "Niente mal di testa";
  const parts: string[] = [INTENSITA[v.dati.intensita ?? "lieve"]];
  if (v.dati.durataOre !== null) parts.push(durataTesto(v.dati.durataOre));
  if (v.dati.sintomi.length) parts.push(v.dati.sintomi.map((s) => SINTOMI[s].toLowerCase()).join(", "));
  if (v.dati.farmaco) parts.push(`preso: ${v.dati.farmaco}`);
  return parts.join(" · ");
}

export function durataTesto(ore: number): string {
  if (ore < 1) return `${Math.round(ore * 60)} minuti`;
  if (ore === 1) return "1 ora";
  return `${String(ore).replace(".", ",")} ore`;
}

/**
 * Promemoria nel calendario del telefono: un evento che si ripete ogni giorno, a ogni orario scelto, per `giorni`
 * giorni, con l'avviso all'ora giusta. Il titolo non contiene numeri né nomi di malattie: dice solo che cosa fare.
 */
export function buildDiarioIcs(d: Pick<Diario, "slug" | "nome" | "promemoria">, orari: string[], giorni: number, dal: string, stamp = new Date()): string {
  const dtstamp = stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cura Privata//Diari//IT", "CALSCALE:GREGORIAN"];
  for (const o of orari.filter((x) => /^\d{2}:\d{2}$/.test(x))) {
    const start = `${dal.replace(/-/g, "")}T${o.replace(":", "")}00`;
    const endM = Number(o.slice(0, 2)) * 60 + Number(o.slice(3)) + 10;
    const end = `${dal.replace(/-/g, "")}T${String(Math.floor(endM / 60) % 24).padStart(2, "0")}${String(endM % 60).padStart(2, "0")}00`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:diario-${d.slug}-${dal}-${o.replace(":", "")}@cura-privata`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `RRULE:FREQ=DAILY;COUNT=${Math.max(1, Math.min(90, giorni))}`,
      `SUMMARY:${icsEscape(d.promemoria.testo)}`,
      `DESCRIPTION:${icsEscape(`Diario: ${d.nome}. Scrivi la misura nella tua area personale di Cura Privata.`)}`,
      "BEGIN:VALARM",
      "TRIGGER:PT0M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape(d.promemoria.testo)}`,
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
