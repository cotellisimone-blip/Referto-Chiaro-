import { z } from "zod";
import { readJson, requireUser } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { openCheckout, providerOrResponse } from "@/lib/payments/checkout";
import { createProductOrder, getEntitlements, productAvailable, PRODUCT_SERVICES } from "@/domain/orders/repository";

/**
 * 2/12/2026 («Battere i concorrenti», P1 e P2): acquisti senza documento. Il pacchetto da 3 referti e il piano Famiglia
 * (un anno o un mese, senza rinnovo automatico). Prezzo deciso dal server; nessun addebito reale senza chiavi e gate.
 */
const Body = z.object({ prodotto: z.enum(PRODUCT_SERVICES as unknown as ["pacchetto3", "famiglia-anno", "famiglia-mese"]) }).strict();

/** Che cosa ha già la persona: referti del pacchetto ancora da usare, piano Famiglia attivo e referti rimasti. */
export async function GET() {
  const g = await requireUser();
  if ("response" in g) return g.response;
  return json(await getEntitlements(g.user.id));
}

export async function POST(req: Request) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const r = await readJson(req, 512);
  if ("response" in r) return r.response;
  const parsed = Body.safeParse(r.body);
  if (!parsed.success) return json({ error: "invalid-request" }, { status: 400 });
  if (!productAvailable(parsed.data.prodotto)) return json({ error: "not-available", message: "Questo acquisto non è disponibile in questo momento." }, { status: 409 });
  const pr = providerOrResponse();
  if ("response" in pr) return pr.response;
  const order = await createProductOrder(g.user.id, { product: parsed.data.prodotto, provider: pr.provider.kind });
  const c = await openCheckout(req, g.user.id, pr.provider, order);
  if ("response" in c) return c.response;
  return json({ id: order.id, checkoutUrl: c.checkoutUrl, provider: pr.provider.kind }, { status: 201 });
}
