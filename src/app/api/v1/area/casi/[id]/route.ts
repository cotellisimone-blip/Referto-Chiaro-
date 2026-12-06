import { z } from "zod";
import { isUuid, readJson, requireUser } from "@/lib/auth/guard";
import { getCase, listDocumentAccess, patientAct } from "@/domain/cases/repository";
import { getOrderForRef } from "@/domain/orders/repository";
import { json } from "@/lib/api";
import { ALLEGATI_ESEMPIO } from "@/domain/secondo-parere/esempi";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const { id } = await params;
  if (!isUuid(id)) return json({ error: "not-found" }, { status: 404 });
  const r = await getCase(g.user.id, id);
  if (!r) return json({ error: "not-found", message: "Richiesta non trovata." }, { status: 404 });
  const order = await getOrderForRef(g.user.id, id);
  const accessi = await listDocumentAccess(g.user.id, id);
  return json({ ...r, accessi, order: order ? { id: order.id, status: order.status, amountCents: order.amountCents } : null });
}

const Body = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("reply-info"), reply: z.string().min(5).max(1500), exampleKeys: z.array(z.string()).max(8).default([]), documentIds: z.array(z.string()).max(8).default([]) }).strict(),
  z.object({ kind: z.literal("followup"), question: z.string().min(10).max(600) }).strict(),
  z.object({ kind: z.literal("publish-consent"), value: z.boolean() }).strict(),
  z.object({ kind: z.literal("rate"), rating: z.number().int().min(1).max(5) }).strict(),
  z.object({ kind: z.literal("close") }).strict(),
  z.object({ kind: z.literal("withdraw") }).strict(),
]);

/** Le azioni del paziente: rispondere allo specialista, domanda di chiarimento, consenso alla pubblicazione, voto, chiusura. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const { id } = await params;
  if (!isUuid(id)) return json({ error: "not-found" }, { status: 404 });
  const b = await readJson(req, 8192);
  if ("response" in b) return b.response;
  // Compatibilità: un corpo vuoto è la vecchia «chiudi».
  const raw = b.body && typeof b.body === "object" && Object.keys(b.body as object).length ? b.body : { kind: "close" };
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return json({ error: "invalid-request", message: "Dati non validi." }, { status: 400 });
  const a = parsed.data;
  if (a.kind === "reply-info" && (!a.documentIds.every(isUuid) || !a.exampleKeys.every((k) => ALLEGATI_ESEMPIO.some((e) => e.key === k)))) return json({ error: "invalid-request" }, { status: 400 });
  const r = await patientAct(g.user.id, id, a);
  if (!r.ok) return json({ error: r.error, message: r.error === "not-found" ? "Richiesta non trovata." : "Questa azione non è possibile in questo momento." }, { status: r.error === "not-found" ? 404 : 409 });
  return json({ ok: true });
}
