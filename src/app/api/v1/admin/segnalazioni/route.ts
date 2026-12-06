import { z } from "zod";
import { readJson, requireRole } from "@/lib/auth/guard";
import { audit, withSystem } from "@/db/client";
import { json } from "@/lib/api";

/** Le segnalazioni dei tester, le più recenti prima (6/12/2026). */
export async function GET() {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  const rows = await withSystem(async (tx) => {
    await audit(tx, { userId: g.user.id, actor: "admin", action: "beta-feedback-listed" });
    return (await tx.query("SELECT * FROM beta_feedback ORDER BY (status = 'nuova') DESC, created_at DESC LIMIT 500")).rows;
  });
  return json({
    segnalazioni: rows.map((r) => ({ id: String(r.id), page: String(r.page), kind: String(r.kind), message: String(r.message), tester: (r.tester as string | null) ?? null, viewport: (r.viewport as string | null) ?? null, status: String(r.status), createdAt: new Date(r.created_at as string).toISOString() })),
  });
}

const Body = z.object({ id: z.string().uuid(), status: z.enum(["nuova", "vista", "risolta"]) }).strict();

export async function POST(req: Request) {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  const b = await readJson(req, 512);
  if ("response" in b) return b.response;
  const parsed = Body.safeParse(b.body);
  if (!parsed.success) return json({ error: "invalid-request" }, { status: 400 });
  await withSystem(async (tx) => {
    await tx.query("UPDATE beta_feedback SET status = $2 WHERE id = $1", [parsed.data.id, parsed.data.status]);
    await audit(tx, { userId: g.user.id, actor: "admin", action: `beta-feedback-${parsed.data.status}`, target: parsed.data.id });
  });
  return json({ ok: true });
}
