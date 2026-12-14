/** Come formatEuro di src/domain/offerta.ts, ripetuto qui perché l'offerta legge i prezzi da questo file. */
function formatEuro(cents: number): string {
  const whole = cents % 100 === 0;
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 }).format(cents / 100);
}

type Env = Record<string, string | undefined>;

/**
 * Il prezzo del secondo parere (6/12/2026, decisione di Simone): due voci separate e dichiarate.
 * - l'onorario dello specialista, che lo sceglie lui dentro una forchetta e lo fattura lui;
 * - la quota di Cura Privata, uguale per tutti, per la piattaforma (documenti protetti, smistamento, assistenza).
 * Totale tra 99 € e 249 €. Nessuna spartizione dell'onorario: la quota è un prezzo a parte (da confermare con
 * avvocato e commercialista, docs/cura-privata/SECONDO_PARERE.md). Mai prezzi scritti a mano nelle pagine.
 */
export const QUOTA_DEFAULT_CENTS = 2900;
export const ONORARIO_MIN_DEFAULT_CENTS = 7000;
export const ONORARIO_MAX_DEFAULT_CENTS = 22000;
/** Onorario proposto al medico che si iscrive, finché non sceglie il suo. */
export const ONORARIO_SUGGERITO_CENTS = 12000;
/** Al massimo cinque giorni lavorativi: ogni specialista sceglie da 1 a 5. */
export const GIORNI_MAX = 5;
/** La domanda di chiarimento inclusa si fa entro sette giorni dal parere. */
export const CHIARIMENTO_GIORNI = 7;

function cents(env: Env, key: string, fallback: number): number {
  const n = Number(env[key]);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

export function quotaCents(env: Env = process.env): number {
  return cents(env, "PRICE_QUOTA_PARERE_CENTS", QUOTA_DEFAULT_CENTS);
}

export function onorarioRange(env: Env = process.env): { min: number; max: number } {
  const min = cents(env, "PARERE_ONORARIO_MIN_CENTS", ONORARIO_MIN_DEFAULT_CENTS);
  const max = Math.max(min, cents(env, "PARERE_ONORARIO_MAX_CENTS", ONORARIO_MAX_DEFAULT_CENTS));
  return { min, max };
}

/** L'onorario dentro la forchetta, arrotondato all'euro. */
export function onorarioValido(feeCents: number | null | undefined, env: Env = process.env): number {
  const { min, max } = onorarioRange(env);
  const v = Number.isFinite(feeCents) ? Math.round(Number(feeCents) / 100) * 100 : ONORARIO_SUGGERITO_CENTS;
  return Math.min(max, Math.max(min, v));
}

export function totaleCents(feeCents: number, env: Env = process.env): number {
  return onorarioValido(feeCents, env) + quotaCents(env);
}

export function totaleMinCents(env: Env = process.env): number {
  return onorarioRange(env).min + quotaCents(env);
}

export function totaleMaxCents(env: Env = process.env): number {
  return onorarioRange(env).max + quotaCents(env);
}

/** «da 99 €» */
export function daLabel(env: Env = process.env): string {
  return `da ${formatEuro(totaleMinCents(env))}`;
}

/** «da 99 a 249 €» */
export function forchettaLabel(env: Env = process.env): string {
  return `da ${formatEuro(totaleMinCents(env)).replace(/\s?€$/, "")} a ${formatEuro(totaleMaxCents(env))}`;
}

/** Le due voci, in una riga: «120 € di onorario dello specialista + 29 € di servizio». */
export function vociLabel(feeCents: number, env: Env = process.env): string {
  return `${formatEuro(onorarioValido(feeCents, env))} di onorario dello specialista + ${formatEuro(quotaCents(env))} di servizio`;
}

export const QUOTA_SPIEGAZIONE = "La quota di servizio è uguale per tutti: copre i documenti protetti, lo smistamento al medico giusto, l'assistenza e il rimborso se qualcosa non va.";

/**
 * La promessa sui tempi, una sola frase in tutto il sito (6/12, intervento 5 della prima analisi).
 * La data esatta si vede prima di pagare; se il parere non arriva entro quella data, si rimborsa tutto.
 */
export const PROMESSA_TEMPI = `Risposta entro la data che vedi prima di pagare, al massimo ${GIORNI_MAX} giorni lavorativi. Se non arriva, ti rimborsiamo tutto.`;
export const PROMESSA_TEMPI_BREVE = `Entro ${GIORNI_MAX} giorni lavorativi o rimborsato`;

/** Data entro cui arriva il parere: `giorni` lavorativi (lunedì–venerdì) dopo `da`, a fine giornata. */
export function scadenzaLavorativa(da: Date, giorni: number): Date {
  const d = new Date(da.getTime());
  let left = Math.max(1, Math.min(GIORNI_MAX, Math.round(giorni)));
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    const wd = d.getUTCDay();
    if (wd !== 0 && wd !== 6) left--;
  }
  d.setUTCHours(21, 0, 0, 0);
  return d;
}
