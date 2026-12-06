import { isUuid, requireUser } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { requestFirstRefund } from "@/domain/orders/repository";

/** Garanzia P5 (2/12/2026): rimborso del primo referto entro 14 giorni, senza domande. */
export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const { id } = await ctx.params;
  if (!isUuid(id)) return json({ error: "not-found" }, { status: 404 });
  const r = await requestFirstRefund(g.user.id, id);
  if (!r.ok) {
    return r.error === "not-found"
      ? json({ error: "not-found" }, { status: 404 })
      : json({ error: "not-refundable", message: "Per questo ordine il rimborso non si può più chiedere: vale per il primo referto, entro 14 giorni." }, { status: 409 });
  }
  return json({ order: r.order });
}
