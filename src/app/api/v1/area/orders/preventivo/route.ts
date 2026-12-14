import { requireUser } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { quoteCapisci } from "@/domain/orders/repository";
import { formatEuro, priceCents, priceLabel, publicPricesEnabled } from "@/domain/offerta";
import { mediciEnabled } from "@/lib/medici";
import { fraseMetodi } from "@/lib/payments/metodi";
import { domandeRefertoCents, GARANZIA_PRIMO_REFERTO, pacchettoDisplay, pacchettoEnabled, rimborsoEnabled } from "@/domain/convenienza";

/** Prezzo di «Capisci il tuo referto» per l'utente collegato: primo referto in promozione o prezzo standard. */
export async function GET(req: Request) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  // 2/12/2026: con ?codice=… il preventivo dice se il codice partner regala il primo referto.
  const codice = new URL(req.url).searchParams.get("codice")?.slice(0, 40) ?? null;
  const q = await quoteCapisci(g.user.id, { partnerCode: codice });
  return json({ amountCents: q.amountCents, amount: formatEuro(q.amountCents), first: q.first, standard: formatEuro(priceCents("capisci")),
    via: q.via, credits: q.credits, famiglia: q.famiglia, partnerLabel: q.partnerLabel, partnerError: q.partnerError,
    pacchetto: pacchettoEnabled() ? pacchettoDisplay() : null,
    garanzia: q.via === "primo" && rimborsoEnabled() ? GARANZIA_PRIMO_REFERTO : null,
    // Senza medici (src/lib/medici.ts) i loro prezzi non escono nemmeno dal server.
    medico: publicPricesEnabled() && mediciEnabled() ? priceLabel("parla-con-un-medico") : null,
    parere: publicPricesEnabled() && mediciEnabled() ? priceLabel("secondo-parere") : null,
    breve: publicPricesEnabled() && mediciEnabled() ? formatEuro(domandeRefertoCents()) : null,
    // 5/12/2026 (punto 8): i metodi di pagamento accesi su Stripe, scritti sotto il pulsante.
    metodi: fraseMetodi(),
  });
}
