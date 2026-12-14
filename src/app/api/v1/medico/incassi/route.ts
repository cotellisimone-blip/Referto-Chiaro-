import { requireRole } from "@/lib/auth/guard";
import { getPhysicianByUser } from "@/domain/cases/repository";
import { audit, withPhysician, withSystem } from "@/db/client";
import { toPayout } from "@/domain/cases/scadenze";
import { connectEnabled, connectOnboardingLink } from "@/lib/payments/connect";
import { publicUrl } from "@/lib/email";
import { json } from "@/lib/api";

/** I miei onorari (6/12/2026): solo le righe dello specialista (RLS su payouts) e se il conto Stripe è collegato. */
export async function GET() {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g.response;
  const p = await getPhysicianByUser(g.user.id);
  if (!p) return json({ error: "no-profile" }, { status: 404 });
  const payouts = await withPhysician(g.user.id, p.id, async (tx) => (await tx.query("SELECT * FROM payouts ORDER BY created_at DESC LIMIT 200")).rows.map(toPayout));
  const linked = await withSystem(async (tx) => Boolean((await tx.query("SELECT stripe_account_id FROM physicians WHERE id = $1", [p.id])).rows[0]?.stripe_account_id));
  return json({ payouts, connect: connectEnabled(), linked });
}

/** Collega il conto per ricevere gli onorari: restituisce il link a Stripe (solo con Stripe Connect attivo). */
export async function POST() {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g.response;
  if (!connectEnabled()) return json({ error: "connect-off", message: "Per ora gli onorari si pagano con bonifico." }, { status: 409 });
  const p = await getPhysicianByUser(g.user.id);
  if (!p) return json({ error: "no-profile" }, { status: 404 });
  const current = await withSystem(async (tx) => (await tx.query("SELECT stripe_account_id FROM physicians WHERE id = $1", [p.id])).rows[0]?.stripe_account_id as string | null);
  const back = publicUrl("/medico");
  const r = await connectOnboardingLink({ accountId: current ?? null, email: g.user.email, returnUrl: back, refreshUrl: back });
  await withSystem(async (tx) => {
    await tx.query("UPDATE physicians SET stripe_account_id = $2 WHERE id = $1", [p.id, r.accountId]);
    await audit(tx, { userId: g.user.id, actor: "physician", action: "physician-connect-onboarding", target: p.id });
  });
  return json({ url: r.url });
}
