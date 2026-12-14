import { formatEuro, priceCents } from "@/domain/offerta";
import { forchettaLabel, quotaCents } from "@/domain/secondo-parere/prezzi";

/**
 * «Battere i concorrenti con prezzo e servizi» (2/12/2026): le 15 proposte approvate da Simone («sì a tutto»).
 * Analisi e fonti: https://claude.ai/artifact/5C8CMKxA3rHY7awWEHv36m (prezzi letti il 2/12/2026).
 *
 * Questo file è l'unica fonte per:
 *  - P1 pacchetto da 3 referti (17,90 €);
 *  - P3 garanzia «medico entro 24 ore o non paghi» e P4 tempi scritti del secondo parere;
 *  - P5 primo referto rimborsato se non sei soddisfatto (entro 14 giorni);
 *  - P6 righe di confronto con i prezzi di mercato, SENZA nomi di concorrenti (parere dell'avvocato prima del lancio);
 *  - P7 codici partner (medici, farmacie, aziende) che regalano il primo referto;
 *  - S1 lingue della spiegazione, S2 «Domande sul referto con un medico», S3/S6/S7/S8 programmi con partner.
 * Il piano Famiglia (P2, S4) sta in src/domain/famiglia/piano.ts. Nessuna frase qui promette diagnosi o risultati.
 */

type Env = Record<string, string | undefined>;

function envCents(env: Env, key: string, fallback: number): number {
  const raw = env[key]?.trim();
  if (raw && /^\d{1,6}$/.test(raw) && Number(raw) <= 100_000) return Number(raw);
  return fallback;
}

// ---------- P1 · Pacchetto da 3 referti ----------

export const PACCHETTO_REFERTI = 3;
export const PACCHETTO_DEFAULT_CENTS = 1790;

/** Il pacchetto si accende e spegne con PACCHETTO_REFERTI="false" (acceso di base). */
export function pacchettoEnabled(env: Env = process.env): boolean {
  return env.PACCHETTO_REFERTI !== "false";
}

export function pacchettoCents(env: Env = process.env): number {
  return envCents(env, "PRICE_PACCHETTO3_CENTS", PACCHETTO_DEFAULT_CENTS);
}

export function pacchettoDisplay(env: Env = process.env) {
  const tot = pacchettoCents(env);
  const each = Math.round(tot / PACCHETTO_REFERTI);
  const single = priceCents("capisci", env);
  const saving = Math.max(0, single * PACCHETTO_REFERTI - tot);
  return {
    amount: formatEuro(tot),
    each: formatEuro(each),
    saving: formatEuro(saving),
    label: `${PACCHETTO_REFERTI} referti a ${formatEuro(tot)}`,
    note: `${formatEuro(each)} a referto invece di ${formatEuro(single)}: risparmi ${formatEuro(saving)}. Non scadono.`,
  };
}

// ---------- 3/12/2026 · «Il tuo anno» e il regalo (Simone: «prezzo abbonamento per ora basso») ----------

/**
 * «Il tuo anno»: un abbonamento per UNA persona, si paga una volta, nessun rinnovo automatico. Fino a 6 referti spiegati
 * in 12 mesi. Prezzo basso per partire (14,90 €), cambiabile con PRICE_ANNO_PERSONA_CENTS; si spegne con ANNO_PERSONA="false".
 */
export const ANNO_PERSONA_DEFAULT_CENTS = 1490;
export const ANNO_PERSONA_REFERTI = 6;
export const ANNO_PERSONA_GIORNI = 365;

export function annoPersonaEnabled(env: Env = process.env): boolean {
  return env.ANNO_PERSONA !== "false";
}

export function annoPersonaCents(env: Env = process.env): number {
  return envCents(env, "PRICE_ANNO_PERSONA_CENTS", ANNO_PERSONA_DEFAULT_CENTS);
}

export function annoPersonaDisplay(env: Env = process.env) {
  const tot = annoPersonaCents(env);
  const each = Math.round(tot / ANNO_PERSONA_REFERTI);
  return {
    amount: formatEuro(tot),
    each: formatEuro(each),
    label: `${formatEuro(tot)} l'anno`,
    note: `Fino a ${ANNO_PERSONA_REFERTI} referti spiegati in 12 mesi, ${formatEuro(each)} a referto. Si paga una volta: nessun rinnovo automatico.`,
  };
}

/**
 * Il regalo: tre referti spiegati da regalare (B1, Natale). Chi compra riceve un codice da dare a chi vuole; chi lo
 * usa nel proprio spazio riceve i tre referti, che non scadono. Prezzo uguale al pacchetto.
 */
export function regaloEnabled(env: Env = process.env): boolean {
  return env.REGALO !== "false" && pacchettoEnabled(env);
}

export function regaloCents(env: Env = process.env): number {
  return pacchettoCents(env);
}

/**
 * «Invita un amico» (B7): chi viene invitato ha il primo referto gratis (vale come primo referto: una volta per
 * persona); chi invita riceve un referto in regalo quando l'amico lo usa, fino a 5 l'anno.
 */
export const INVITI_PREMI_ANNO = 5;
export function invitiEnabled(env: Env = process.env): boolean {
  return env.INVITA_UN_AMICO !== "false";
}

// ---------- P3 · Garanzia sul medico, P4 · tempi del secondo parere ----------

export const GARANZIA_MEDICO_ORE = 24;
export const GARANZIA_MEDICO = `Se nessun medico conferma entro ${GARANZIA_MEDICO_ORE} ore, non paghi nulla.`;
export const GARANZIA_MEDICO_BREVE = `Medico entro ${GARANZIA_MEDICO_ORE} ore o non paghi`;

export const PARERE_GIORNI = 5;
export const PARERE_TEMPI = `Parere scritto entro la data che lo specialista ti indica prima di pagare, al massimo ${PARERE_GIORNI} giorni lavorativi. Se non arriva, ti rimborsiamo tutto.`;

// ---------- P5 · Primo referto rimborsato ----------

export const RIMBORSO_GIORNI = 14;
export const GARANZIA_PRIMO_REFERTO = `Il primo referto non ti convince? Entro ${RIMBORSO_GIORNI} giorni ti restituiamo quanto pagato, con un tocco dalla pagina dell'ordine. Senza domande.`;
export const GARANZIA_PRIMO_REFERTO_BREVE = "Primo referto soddisfatti o rimborsati";

export function rimborsoEnabled(env: Env = process.env): boolean {
  return env.RIMBORSO_PRIMO_REFERTO !== "false";
}

/** Il rimborso si può chiedere per il primo referto pagato, entro 14 giorni dal pagamento. */
export function rimborsoAncoraPossibile(paidAt: string | null, now: Date = new Date()): boolean {
  if (!paidAt) return false;
  const t = new Date(paidAt).getTime();
  return Number.isFinite(t) && now.getTime() - t <= RIMBORSO_GIORNI * 86_400_000;
}

// ---------- P6 · Confronto con il mercato (senza nomi) ----------

/**
 * Prezzi di mercato letti il 2/12/2026 su pagine pubbliche di servizi italiani e su una guida di confronto.
 * Nessun nome di concorrente: la pubblicità comparativa ha regole precise (D.Lgs. 145/2007), il testo va rivisto
 * dall'avvocato prima del lancio (docs/PRODUCTION_GATES.md). Spento con CONFRONTO_PREZZI="false".
 */
export function confrontoEnabled(env: Env = process.env): boolean {
  return env.CONFRONTO_PREZZI !== "false";
}

export const CONFRONTO = {
  referto: { mercato: "Le app che leggono le analisi chiedono spesso circa 10 € a referto.", noi: (env: Env = process.env) => `Da noi il primo ${formatEuro(Math.min(priceCents("capisci", env), envCents(env, "PRICE_CAPISCI_FIRST_CENTS", 290)))}, poi ${formatEuro(priceCents("capisci", env))}.` },
  video: { mercato: "Un videoconsulto privato costa di solito tra 50 e 100 €, e il prezzo cambia da medico a medico.", noi: (env: Env = process.env) => `Da noi ${formatEuro(priceCents("parla-con-un-medico", env))}, prezzo fisso.` },
  parere: { mercato: "Un secondo parere privato costa spesso 150–200 €; nei grandi centri anche 350–500 €.", noi: (env: Env = process.env) => `Da noi ${forchettaLabel(env)}, tutto compreso: l’onorario lo sceglie lo specialista, il servizio è ${formatEuro(quotaCents(env))} per tutti.` },
} as const;

// ---------- P7 · Codici partner ----------

export type PartnerKind = "medico" | "farmacia" | "azienda" | "partner";

export interface PartnerCode {
  code: string;
  kind: PartnerKind;
  /** Nome mostrato alla persona: «la tua farmacia», mai il nome di un'attività senza accordo firmato. */
  label: string;
  /** Solo per prove e anteprima: nessun accordo reale. */
  esempio: boolean;
}

/**
 * Codici di ESEMPIO, attivi solo in dimostrazione (DEMO_MODE diverso da "false"). I codici veri si aggiungono con
 * PARTNER_CODES="CODICE:tipo,CODICE2:tipo" solo dopo un accordo scritto con il partner.
 */
export const PARTNER_CODES_ESEMPIO: PartnerCode[] = [
  { code: "FARMACIA-PROVA", kind: "farmacia", label: "la tua farmacia", esempio: true },
  { code: "MEDICO-PROVA", kind: "medico", label: "il tuo medico", esempio: true },
  { code: "AZIENDA-PROVA", kind: "azienda", label: "la tua azienda", esempio: true },
];

const KIND_LABEL: Record<PartnerKind, string> = { medico: "il tuo medico", farmacia: "la tua farmacia", azienda: "la tua azienda", partner: "un nostro partner" };

export function normalizePartnerCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "").slice(0, 32);
}

export function partnerCodes(env: Env = process.env): PartnerCode[] {
  const real = (env.PARTNER_CODES ?? "")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
    .flatMap((x) => {
      const [c, k] = x.split(":");
      const code = normalizePartnerCode(c ?? "");
      const kind = (["medico", "farmacia", "azienda", "partner"] as const).find((v) => v === k?.trim()) ?? "partner";
      return /^[A-Z0-9-]{4,32}$/.test(code) ? [{ code, kind, label: KIND_LABEL[kind], esempio: false }] : [];
    });
  const demo = env.DEMO_MODE !== "false" ? PARTNER_CODES_ESEMPIO : [];
  return [...real, ...demo];
}

export function findPartnerCode(raw: string, env: Env = process.env): PartnerCode | null {
  const code = normalizePartnerCode(raw);
  if (!code) return null;
  return partnerCodes(env).find((p) => p.code === code) ?? null;
}

/** Valore salvato in orders.promo per un codice partner: «partner:CODICE». */
export const partnerPromo = (p: PartnerCode) => `partner:${p.code}`;

// ---------- S1 · Il referto nella tua lingua ----------

export interface Lingua {
  code: "en" | "ro" | "ar" | "es" | "uk" | "zh";
  name: string;
  /** Nome della lingua nella lingua stessa. */
  native: string;
  dir: "ltr" | "rtl";
  /** Frase di benvenuto: bozza da far verificare a una persona madrelingua prima del lancio. */
  hello: string;
}

export const LINGUE: Lingua[] = [
  { code: "en", name: "Inglese", native: "English", dir: "ltr", hello: "Your Italian lab report, explained in plain English." },
  { code: "ro", name: "Rumeno", native: "Română", dir: "ltr", hello: "Analizele tale din Italia, explicate pe înțelesul tău, în limba română." },
  { code: "ar", name: "Arabo", native: "العربية", dir: "rtl", hello: "تقرير تحاليلك الإيطالي، مشروح بكلمات بسيطة باللغة العربية." },
  { code: "es", name: "Spagnolo", native: "Español", dir: "ltr", hello: "Tus análisis italianos, explicados con palabras sencillas en español." },
  { code: "uk", name: "Ucraino", native: "Українська", dir: "ltr", hello: "Ваші італійські аналізи, пояснені простими словами українською." },
  { code: "zh", name: "Cinese", native: "中文", dir: "ltr", hello: "用简单的中文为您解释意大利的化验报告。" },
];

// ---------- S2 · Domande sul referto con un medico ----------

export const DOMANDE_REFERTO_DEFAULT_CENTS = 3900;
export const DOMANDE_REFERTO_MINUTI = 15;

export function domandeRefertoCents(env: Env = process.env): number {
  return envCents(env, "PRICE_DOMANDE_REFERTO_CENTS", DOMANDE_REFERTO_DEFAULT_CENTS);
}

export const DOMANDE_REFERTO = {
  name: "Domande sul referto con un medico",
  short: "15 minuti sul referto",
  oneLiner: `${DOMANDE_REFERTO_MINUTI} minuti in video con un medico di medicina generale, solo sulle domande che ti ha lasciato il referto.`,
  includes: [
    `Circa ${DOMANDE_REFERTO_MINUTI} minuti in video, su appuntamento`,
    "Il medico ha davanti il tuo referto e il report che hai già",
    "Porti le domande del report: lui ti risponde e ti dice se serve altro",
    "Un breve riepilogo scritto dopo il colloquio",
  ],
  notFor: ["Urgenze: in quel caso chiama il 112", "Dubbi che non riguardano il referto: per quelli c'è il videoconsulto da 20–25 minuti"],
} as const;

// ---------- S3, S6, S7, S8 · Programmi con partner ----------

export interface Programma {
  id: "esami" | "aziende" | "farmacie" | "partner";
  href: string;
  title: string;
  lead: string;
}

export const PROGRAMMI: Programma[] = [
  { id: "esami", href: "/prevenzione/prenota-esami", title: "Prenota gli esami di base", lead: "Con laboratori partner, e la prima lettura del referto inclusa." },
  { id: "aziende", href: "/per-le-aziende", title: "Cura Privata per le aziende", lead: "Un benefit di welfare: l'azienda paga, i dati restano solo del dipendente." },
  { id: "farmacie", href: "/farmacie-amiche", title: "Farmacie amiche", lead: "Una cartolina al banco con il primo referto gratis." },
  { id: "partner", href: "/per-i-partner", title: "Per assicurazioni e partner", lead: "La lettura dei referti dentro i vostri pacchetti salute." },
];

/** Prezzo proposto alle aziende (S6), per dipendente al mese, IVA esclusa. È una base di trattativa, non un listino. */
export const AZIENDE_CENTS_MESE = 200;
/** Prezzo all'ingrosso proposto ai partner (S8), per lettura, IVA esclusa. Base di trattativa. */
export const PARTNER_CENTS_LETTURA = 100;
