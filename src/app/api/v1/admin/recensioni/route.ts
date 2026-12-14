import { z } from "zod";
import { readJson, requireRole } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { approvaRecensione, tutteLeRecensioni } from "@/domain/recensioni/repository";

/** 5/12/2026 (punto 16): l'admin legge ogni recensione prima che vada in pubblico. */
export async function GET() {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  return json({ recensioni: await tutteLeRecensioni() });
}

const Body = z.object({ id: z.string().uuid(), approva: z.boolean() }).strict();

export async function POST(req: Request) {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  // L'admin dimostrativo non pubblica nulla.
  if (g.user.isDemo) return json({ error: "demo", message: "Nella versione di prova non si pubblica nulla." }, { status: 403 });
  const r = await readJson(req, 1_024);
  if ("response" in r) return r.response;
  const p = Body.safeParse(r.body);
  if (!p.success) return json({ error: "invalid-request" }, { status: 400 });
  const ok = await approvaRecensione(g.user.id, p.data.id, p.data.approva);
  return ok ? json({ ok: true }) : json({ error: "not-found", message: "Recensione non trovata o senza permesso di pubblicazione." }, { status: 404 });
}
