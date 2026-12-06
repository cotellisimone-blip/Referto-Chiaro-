import { z } from "zod";
import { isUuid, readJson, requireRole } from "@/lib/auth/guard";
import { adminListPublishable } from "@/domain/cases/repository";
import { adminCreateQaDraft, adminListQa } from "@/domain/qa/repository";
import { json } from "@/lib/api";

export async function GET() {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  return json({ entries: await adminListQa(g.user.id), publishable: await adminListPublishable(g.user.id) });
}

const Body = z.object({ caseId: z.string(), title: z.string().trim().min(10).max(160), question: z.string().trim().min(20).max(1200), answer: z.string().trim().min(40).max(4000) }).strict();

/** Bozza anonima da un parere chiuso con il consenso del paziente. Poi la approva lo specialista. */
export async function POST(req: Request) {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  const b = await readJson(req, 16_384);
  if ("response" in b) return b.response;
  const parsed = Body.safeParse(b.body);
  if (!parsed.success || !isUuid(parsed.data.caseId)) return json({ error: "invalid-request", message: "Controlla titolo, domanda e risposta." }, { status: 400 });
  const r = await adminCreateQaDraft(g.user.id, parsed.data);
  return r.ok ? json({ id: r.id }, { status: 201 }) : json({ error: r.error, message: "Il paziente non ha dato il consenso alla pubblicazione." }, { status: 409 });
}
