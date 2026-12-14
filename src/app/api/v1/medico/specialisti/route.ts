import { requireRole } from "@/lib/auth/guard";
import { getPhysicianByUser } from "@/domain/cases/repository";
import { listPublicSpecialists } from "@/domain/physicians/repository";
import { json } from "@/lib/api";

/** Per chi smista i casi: gli specialisti verificati a cui affidarli. */
export async function GET() {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g.response;
  const p = await getPhysicianByUser(g.user.id);
  if (!p || p.status !== "verified") return json({ error: "not-verified" }, { status: 403 });
  return json({ specialists: await listPublicSpecialists() });
}
