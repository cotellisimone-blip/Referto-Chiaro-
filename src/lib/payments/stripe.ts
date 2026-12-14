import Stripe from "stripe";
import { SERVICES } from "@/domain/catalog";
import { serviceForOrder } from "@/domain/offerta";

const PRODUCT_NAMES: Record<string, string> = { pacchetto3: "Pacchetto da 3 referti", "famiglia-anno": "Piano Famiglia, un anno", "famiglia-mese": "Piano Famiglia, un mese", regalo3: "Regalo: 3 referti spiegati", "anno-persona": "Il tuo anno: 6 referti spiegati" };
import type { PaymentProvider } from "./types";
import { stripePaymentMethodConfiguration } from "./metodi";

export function stripeProvider(secretKey: string, kind: "stripe-test" | "stripe-live"): PaymentProvider {
  const stripe = new Stripe(secretKey);
  return {
    kind,
    async createCheckout(order, { successUrl, cancelUrl }) {
      const name = PRODUCT_NAMES[order.service] ?? serviceForOrder(order.service)?.name ?? SERVICES.find((s) => s.id === order.service)?.name ?? order.service;
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        // 5/12/2026 (punto 8): nessun elenco di metodi qui, così Stripe mostra quelli accesi nel pannello
        // (carta, PayPal, Satispay, Google Pay, Apple Pay). Con una configurazione precisa, si usa quella.
        ...(stripePaymentMethodConfiguration() ? { payment_method_configuration: stripePaymentMethodConfiguration()! } : {}),
        locale: "it",
        client_reference_id: order.id,
        metadata: { orderId: order.id },
        line_items: [
          {
            quantity: 1,
            price_data: { currency: order.currency, unit_amount: order.amountCents, product_data: { name: `${name} — Cura Privata` } },
          },
        ],
        success_url: successUrl,
        cancel_url: cancelUrl,
      });
      if (!session.url) throw new Error("Stripe non ha restituito un URL di checkout");
      return { checkoutUrl: session.url, providerRef: session.id };
    },
  };
}

/** Costruisce l'evento verificando la firma. Lancia se la firma non è valida. */
export function verifyStripeEvent(rawBody: string, signature: string, webhookSecret: string): Stripe.Event {
  return Stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
}
