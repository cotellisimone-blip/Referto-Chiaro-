import { isUuid, requireUser } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { getDocument } from "@/domain/pipeline/repository";
import { buildAnteprima } from "@/domain/reporting/anteprima";

/** 5/12/2026 (punto 7): l'anteprima gratuita, dopo la conferma dei valori e prima del pagamento. */
export async function GET(_req: Request, ctx: RouteContext<"/api/v1/area/documents/[id]/anteprima">) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const { id } = await ctx.params;
  if (!isUuid(id)) return json({ error: "not-found" }, { status: 404 });
  const doc = await getDocument(g.user.id, id);
  if (!doc?.extracted || !doc.verification) return json({ error: "not-found" }, { status: 404 });
  return json(buildAnteprima(doc.extracted, doc.verification.confirmedObservationIds));
}
