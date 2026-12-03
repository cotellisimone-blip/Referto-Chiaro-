import { domicilioEnabled, mediciEnabled, videoconsultoEnabled } from "@/lib/medici";
import { formatEuro, priceCents } from "@/domain/offerta";

/**
 * 2/12/2026 («Battere i concorrenti», proposte P2 e S4, sì di Simone): il piano è ATTIVO. 39 € l'anno oppure 3,90 € per un
 * mese, SENZA rinnovo automatico (si paga una volta, alla scadenza si sceglie se continuare). Con l'anno: fino a
 * 24 referti spiegati per tutta la famiglia; con un mese: 2. «Segui un genitore» è dentro il piano.
 *
 * Storia: «Cura Privata Famiglia» (13/11/2026) era nata come PROPOSTA di abbonamento, non un listino deciso.
 * Il titolare decide prezzo e contenuto; finché `PIANO_FAMIGLIA_STATO` è «proposta» le pagine lo dicono
 * accanto al prezzo e l'unica azione è «Avvisami quando parte». Nessun pagamento ricorrente è attivo.
 *
 * Idea: lo spazio personale (archivio, numeri nel tempo, promemoria per sé) resta gratuito, perché è ciò che fa
 * tornare. Si paga quando si segue qualcun altro e quando si vogliono le spiegazioni senza contare i referti.
 */
export const PIANO_FAMIGLIA_STATO: "proposta" | "attivo" = "attivo";
export const FAMIGLIA_YEAR_DEFAULT_CENTS = 3900;
/** Referti «Capisci» inclusi ogni anno per tutta la famiglia (uso ragionevole). */
export const FAMIGLIA_CAPISCI_INCLUSI = 24;
/** Un mese da 3,90 €: referti inclusi e prezzo. Nessun rinnovo automatico. */
export const FAMIGLIA_MONTH_DEFAULT_CENTS = 390;
export const FAMIGLIA_CAPISCI_MESE = 2;
export const FAMIGLIA_GIORNI = { anno: 365, mese: 30 } as const;
export type FamigliaDurata = keyof typeof FAMIGLIA_GIORNI;
/** Sconto proposto su visita a domicilio e videoconsulto, in centesimi. */
export const FAMIGLIA_SCONTO_VISITA_CENTS = 1000;

type Env = Record<string, string | undefined>;

export function famigliaYearCents(env: Env = process.env): number {
  const raw = env.PRICE_FAMIGLIA_YEAR_CENTS?.trim();
  if (raw && /^\d{1,6}$/.test(raw) && Number(raw) <= 100_000)
    return Number(raw);
  return FAMIGLIA_YEAR_DEFAULT_CENTS;
}

export function famigliaMonthCents(env: Env = process.env): number {
  const raw = env.PRICE_FAMIGLIA_MONTH_CENTS?.trim();
  if (raw && /^\d{1,6}$/.test(raw) && Number(raw) <= 100_000) return Number(raw);
  return FAMIGLIA_MONTH_DEFAULT_CENTS;
}

/** Prezzo e referti inclusi per la durata scelta. */
export function famigliaOffer(durata: FamigliaDurata, env: Env = process.env): { cents: number; referti: number; giorni: number } {
  return durata === "anno"
    ? { cents: famigliaYearCents(env), referti: FAMIGLIA_CAPISCI_INCLUSI, giorni: FAMIGLIA_GIORNI.anno }
    : { cents: famigliaMonthCents(env), referti: FAMIGLIA_CAPISCI_MESE, giorni: FAMIGLIA_GIORNI.mese };
}

export function famigliaPrice(env: Env = process.env) {
  const year = famigliaYearCents(env);
  const month = Math.round(year / 12);
  const monthPass = famigliaMonthCents(env);
  const capisci = priceCents("capisci", env);
  // Dal referto numero N in poi il piano costa meno che pagarli uno per uno.
  const breakEven = capisci > 0 ? Math.ceil(year / capisci) : null;
  return {
    amount: formatEuro(year),
    per: "l'anno",
    monthly: `circa ${formatEuro(month)} al mese`,
    discount: formatEuro(FAMIGLIA_SCONTO_VISITA_CENTS),
    breakEven,
    label: `${formatEuro(year)} l'anno`,
    monthPass: formatEuro(monthPass),
    monthPassLabel: `oppure ${formatEuro(monthPass)} per un mese`,
    proposal: PIANO_FAMIGLIA_STATO === "proposta",
  };
}

export const SPAZIO_GRATUITO = [
  "I tuoi referti in archivio, ordinati per data",
  "I tuoi numeri nel tempo, esame per esame",
  "Promemoria per le tue visite e i tuoi controlli",
] as const;

export function famigliaIncludes(env: Env = process.env): string[] {
  const p = famigliaPrice(env);
  return [
    "Fino a cinque familiari, ognuno con la sua scheda",
    "Segui un genitore: i suoi referti, i diari e i promemoria, con il suo consenso",
    "Numeri nel tempo e promemoria per tutta la famiglia",
    `«Capisci il tuo referto» incluso, fino a ${FAMIGLIA_CAPISCI_INCLUSI} referti l'anno (${FAMIGLIA_CAPISCI_MESE} con un mese)`,
    "Il foglio per ogni visita, con domande e ultimi numeri",
    // Lo sconto sulle visite ha senso solo con i medici accesi (src/lib/medici.ts).
    ...(mediciEnabled() && (domicilioEnabled() || videoconsultoEnabled()) ? [domicilioEnabled() && videoconsultoEnabled() ? `${p.discount} in meno su ogni visita a domicilio e videoconsulto` : domicilioEnabled() ? `${p.discount} in meno su ogni visita a domicilio` : `${p.discount} in meno su ogni videoconsulto`] : []),
  ];
}
