import { requireRole } from "@/lib/auth/guard";
import { adminListCases } from "@/domain/cases/repository";
import { processaScadenze } from "@/domain/cases/scadenze";
import { audit, withSystem } from "@/db/client";
import { json } from "@/lib/api";

export async function GET() {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  return json({ cases: await adminListCases(g.user.id) });
}

/** 6/12/2026: le scadenze girano ogni notte (cron); qui l'amministrazione le può far girare subito. */
export async function POST() {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  const esito = await processaScadenze();
  await withSystem((tx) => audit(tx, { userId: g.user.id, actor: "admin", action: "case-deadlines-run" }));
  return json({ ok: true, esito });
}
