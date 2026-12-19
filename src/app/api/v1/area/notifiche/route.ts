import { readJson, requireUser } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { deleteSubscriptions, isValidSubscription, pushConfigured, saveSubscription } from "@/lib/notifiche-push";

/** Notifiche sul telefono (19/12/2026): il browser consegna l'indirizzo, noi lo teniamo finché la persona non le spegne. */
export async function GET() {
  const g = await requireUser();
  if ("response" in g) return g.response;
  return json({ server: pushConfigured() });
}

export async function POST(req: Request) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  if (!pushConfigured()) return json({ error: "not-configured", message: "Le notifiche dal server non sono ancora accese: ti avvisiamo quando apri l'app." }, { status: 409 });
  const r = await readJson(req, 4_096);
  if ("response" in r) return r.response;
  if (!isValidSubscription(r.body)) return json({ error: "invalid-request" }, { status: 400 });
  await saveSubscription(g.user.id, r.body);
  return json({ ok: true });
}

export async function DELETE(req: Request) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const endpoint = new URL(req.url).searchParams.get("endpoint") ?? undefined;
  await deleteSubscriptions(g.user.id, endpoint);
  return json({ ok: true });
}
