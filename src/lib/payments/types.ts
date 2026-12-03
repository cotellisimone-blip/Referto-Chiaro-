export type ProviderKind = "simulated" | "stripe-test" | "stripe-live";

export interface CheckoutOrder {
  id: string;
  service: "essenziale" | "completo" | "secondo-parere" | "videoconsulto" | "pacchetto3" | "famiglia-anno" | "famiglia-mese" | "regalo3" | "anno-persona";
  amountCents: number;
  currency: string;
}

export interface PaymentProvider {
  kind: ProviderKind;
  createCheckout(order: CheckoutOrder, urls: { successUrl: string; cancelUrl: string }): Promise<{ checkoutUrl: string; providerRef: string }>;
}
