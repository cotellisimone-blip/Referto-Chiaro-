import { z } from "zod";
import { isUuid, readJson, requireRole } from "@/lib/auth/guard";
import { adminSegnaPagato } from "@/domain/cases/scadenze";
import { withSystem } from "@/db/client";
import { connectEnabled, transferPayout } from "@/lib/payments/connect";
import { json } from "@/lib/api";

const Body = z.discriminatedUnion("modo", [
  z.object({ modo: z.literal("bonifico"), riferimento: z.string().trim().max(80).optional() }).strict(),
  z.object({ modo: z.literal("stripe") }).strict(),
]);

/** Segna un onorario come pagato: a mano (bonifico, con un riferimento) o con un trasferimento Stripe Connect. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  const { id } = await params;
  if (!isUuid(id)) return json({ error: "not-found" }, { status: 404 });
  const b = await readJson(req, 1024);
  if ("response" in b) return b.response;
  const parsed = Body.safeParse(b.body);
  if (!parsed.success) return json({ error: "invalid-request" }, { status: 400 });
  const row = await withSystem(async (tx) => {
    const r = await tx.query("SELECT y.*, p.stripe_account_id FROM payouts y JOIN physicians p ON p.id = y.physician_id WHERE y.id = $1", [id]);
    return r.rows[0] ?? null;
  });
  if (!row) return json({ error: "not-found" }, { status: 404 });
  if (row.status !== "maturato") return json({ error: "invalid-state", message: "Questo onorario non è da pagare." }, { status: 409 });
  if (new Date(row.payable_from as string).getTime() > Date.now()) return json({ error: "too-early", message: "Si paga dopo i sette giorni del chiarimento." }, { status: 409 });
  let ref: string | null = parsed.data.modo === "bonifico" ? parsed.data.riferimento || "bonifico" : null;
  if (parsed.data.modo === "stripe") {
    if (!connectEnabled()) return json({ error: "connect-off", message: "Stripe Connect non è attivo." }, { status: 409 });
    if (!row.stripe_account_id) return json({ error: "no-account", message: "Lo specialista non ha ancora collegato il suo conto." }, { status: 409 });
    ref = await transferPayout({ payoutId: id, accountId: String(row.stripe_account_id), feeCents: Number(row.fee_cents), caseId: String(row.case_id) });
  }
  const ok = await adminSegnaPagato(g.user.id, id, ref);
  return ok ? json({ ok: true }) : json({ error: "invalid-state" }, { status: 409 });
}
