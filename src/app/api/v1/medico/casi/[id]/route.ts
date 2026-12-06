import { z } from "zod";
import { isUuid, readJson, requireRole } from "@/lib/auth/guard";
import { getPhysicianByUser, getPhysicianCase, physicianAct } from "@/domain/cases/repository";
import { json } from "@/lib/api";
import { partiDaSistemare } from "@/domain/secondo-parere/parere";

const Opinion = z.object({ domanda: z.string(), documenti: z.string(), valutazione: z.string(), perIlTuoMedico: z.string(), limiti: z.string() }).strict();

const Body = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("accept"), responseDays: z.number().int().min(1).max(5).optional() }).strict(),
  z.object({ kind: z.literal("request-info"), request: z.string().min(10).max(800) }).strict(),
  z.object({ kind: z.literal("decline"), reason: z.string().min(10).max(600) }).strict(),
  // La firma è un'azione esplicita: il testo deve essere riletto e confermato dal medico.
  z.object({ kind: z.literal("answer"), opinion: Opinion, confirmResponsibility: z.literal(true) }).strict(),
  z.object({ kind: z.literal("followup-answer"), answer: z.string().min(20).max(2000) }).strict(),
  z.object({ kind: z.literal("assign"), specialistId: z.string(), note: z.string().max(400).default("") }).strict(),
]);

async function ctx() {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g;
  const p = await getPhysicianByUser(g.user.id);
  if (!p || p.status !== "verified") return { response: json({ error: "not-verified", message: "Profilo non verificato." }, { status: 403 }) };
  return { user: g.user, physician: p };
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const c = await ctx();
  if ("response" in c) return c.response;
  const { id } = await params;
  if (!isUuid(id)) return json({ error: "not-found" }, { status: 404 });
  const r = await getPhysicianCase(c.user.id, c.physician.id, id);
  if (!r) return json({ error: "not-found", message: "Caso non trovato o non assegnato a te." }, { status: 404 });
  return json(r);
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const c = await ctx();
  if ("response" in c) return c.response;
  const { id } = await params;
  if (!isUuid(id)) return json({ error: "not-found" }, { status: 404 });
  const b = await readJson(req, 32_768);
  if ("response" in b) return b.response;
  const parsed = Body.safeParse(b.body);
  if (!parsed.success) return json({ error: "invalid-request", message: "Dati non validi: controlla i campi e la conferma di responsabilità." }, { status: 400 });
  const a = parsed.data;
  if (a.kind === "answer") {
    const bad = partiDaSistemare(a.opinion);
    if (bad.length) return json({ error: "invalid-opinion", parts: bad, message: "Completa tutte e cinque le parti del parere." }, { status: 400 });
  }
  if (a.kind === "assign" && !isUuid(a.specialistId)) return json({ error: "invalid-request" }, { status: 400 });
  const r = await physicianAct(c.user.id, c.physician.id, id, a);
  if (!r.ok) {
    const message = { "not-found": "Caso non trovato.", "invalid-state": "Azione non consentita in questo stato.", "not-paid": "Il paziente non ha ancora pagato: potrai firmare il parere appena il pagamento risulta registrato.", "physician-unavailable": "Lo specialista scelto non è disponibile." }[r.error];
    return json({ error: r.error, message }, { status: r.error === "not-found" ? 404 : 409 });
  }
  return json({ case: r.case });
}
