/**
 * 5/12/2026 (punto 8 dei «20 punti»): come si può pagare. Molti italiani sopra i 50 anni non vogliono scrivere la carta
 * su un sito nuovo: PayPal, Satispay, Google Pay e Apple Pay aiutano. Su Stripe Checkout si accendono dal pannello di
 * Stripe (Impostazioni → Metodi di pagamento): il codice non elenca metodi, quindi Stripe mostra quelli accesi lì.
 *
 *   METODI_PAGAMENTO="carta,paypal,satispay,googlepay,applepay"   quelli davvero accesi su Stripe (si scrivono nel sito)
 *   STRIPE_PAYMENT_METHOD_CONFIGURATION="pmc_…"                    facoltativo: una configurazione precisa di Stripe
 *
 * Senza METODI_PAGAMENTO il sito non promette nessun metodo: meglio niente che un metodo che poi non c'è.
 */
type Env = Record<string, string | undefined>;

const NOMI: Record<string, string> = { carta: "carta", paypal: "PayPal", satispay: "Satispay", googlepay: "Google Pay", applepay: "Apple Pay", bancomat: "Bancomat Pay", klarna: "Klarna" };

export function metodiPagamento(env: Env = process.env): string[] {
  return (env.METODI_PAGAMENTO ?? "")
    .split(",")
    .map((x) => x.trim().toLowerCase().replace(/[\s_-]/g, ""))
    .filter((x, i, a) => x in NOMI && a.indexOf(x) === i)
    .map((x) => NOMI[x]);
}

/** «Puoi pagare con carta, PayPal o Satispay.» oppure null. */
export function fraseMetodi(env: Env = process.env): string | null {
  const m = metodiPagamento(env);
  if (!m.length) return null;
  const elenco = m.length === 1 ? m[0] : `${m.slice(0, -1).join(", ")} o ${m[m.length - 1]}`;
  return `Puoi pagare con ${elenco}.`;
}

export function stripePaymentMethodConfiguration(env: Env = process.env): string | null {
  const v = env.STRIPE_PAYMENT_METHOD_CONFIGURATION?.trim();
  return v && /^pmc_[A-Za-z0-9]+$/.test(v) ? v : null;
}
