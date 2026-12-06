import { requireRole } from "@/lib/auth/guard";
import { adminListPhysicianDetails, CHECKS } from "@/domain/physicians/repository";
import { json } from "@/lib/api";

export async function GET() {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  return json({ physicians: await adminListPhysicianDetails(g.user.id), checks: CHECKS });
}
