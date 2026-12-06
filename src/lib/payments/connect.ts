import "server-only";
import Stripe from "stripe";
import { readFlags } from "@/lib/feature-flags";

/**
 * Stripe Connect per gli onorari degli specialisti (6/12/2026, «prossimi miglioramenti»).
 *
 * Idea: lo specialista collega un suo conto Stripe (Express); quando l'onorario diventa pagabile l'amministrazione
 * lo trasferisce con un tocco, e la quota di servizio resta a Cura Privata. Onorario e quota restano voci separate,
 * come deciso il 6/12 (da confermare con avvocato e commercialista: chi fattura che cosa).
 *
 * Spento finché non ci sono: STRIPE_CONNECT="true", una chiave Stripe (STRIPE_SECRET_KEY) e, per la chiave live,
 * il gate livePayments. Senza, il registro degli onorari funziona lo stesso: si paga con bonifico e si segna «pagato».
 */
type Env = Record<string, string | undefined>;

export function connectEnabled(env: Env = process.env): boolean {
  if (env.STRIPE_CONNECT !== "true") return false;
  const key = env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (key.startsWith("sk_test_")) return true;
  return key.startsWith("sk_live_") && readFlags(env).livePayments;
}

function client(env: Env = process.env): Stripe {
  if (!connectEnabled(env)) throw new Error("Stripe Connect non è attivo.");
  return new Stripe(env.STRIPE_SECRET_KEY!.trim());
}

/** Crea (se manca) il conto collegato dello specialista e restituisce il link per completarlo su Stripe. */
export async function connectOnboardingLink(a: { accountId: string | null; email: string; returnUrl: string; refreshUrl: string }): Promise<{ accountId: string; url: string }> {
  const stripe = client();
  const accountId =
    a.accountId ??
    (
      await stripe.accounts.create({
        type: "express",
        country: "IT",
        email: a.email,
        capabilities: { transfers: { requested: true } },
        business_type: "individual",
        metadata: { ruolo: "specialista-cura-privata" },
      })
    ).id;
  const link = await stripe.accountLinks.create({ account: accountId, type: "account_onboarding", return_url: a.returnUrl, refresh_url: a.refreshUrl });
  return { accountId, url: link.url };
}

/** Trasferisce l'onorario al conto dello specialista. Idempotente sul registro: la chiave è l'id della riga. */
export async function transferPayout(a: { payoutId: string; accountId: string; feeCents: number; caseId: string }): Promise<string> {
  const stripe = client();
  const t = await stripe.transfers.create(
    { amount: a.feeCents, currency: "eur", destination: a.accountId, transfer_group: `caso-${a.caseId}`, metadata: { payoutId: a.payoutId } },
    { idempotencyKey: `payout-${a.payoutId}` },
  );
  return t.id;
}
