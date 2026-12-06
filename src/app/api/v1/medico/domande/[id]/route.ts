import { isUuid, requireRole } from "@/lib/auth/guard";
import { getPhysicianByUser } from "@/domain/cases/repository";
import { physicianApproveQa } from "@/domain/qa/repository";
import { json } from "@/lib/api";

/** Lo specialista approva la versione anonima del suo parere: comparirà con il suo nome. */
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g.response;
  const { id } = await params;
  if (!isUuid(id)) return json({ error: "not-found" }, { status: 404 });
  const p = await getPhysicianByUser(g.user.id);
  if (!p || p.status !== "verified") return json({ error: "not-verified" }, { status: 403 });
  return (await physicianApproveQa(g.user.id, p.id, id)) ? json({ ok: true }) : json({ error: "not-found" }, { status: 404 });
}
