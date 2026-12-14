import { z } from "zod";
import { readJson, requireUser } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { redeemGift } from "@/domain/orders/regali";

/** 3/12/2026: usa un codice regalo. I referti vanno tra i crediti di chi lo usa e non scadono. */
const Body = z.object({ codice: z.string().min(4).max(40) }).strict();

export async function POST(req: Request) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const r = await readJson(req, 512);
  if ("response" in r) return r.response;
  const parsed = Body.safeParse(r.body);
  if (!parsed.success) return json({ error: "invalid-request" }, { status: 400 });
  const out = await redeemGift(g.user.id, parsed.data.codice);
  if (!out.ok) {
    const message = out.error === "gia-usato" ? "Questo codice è già stato usato." : out.error === "tuo" ? "È un regalo che hai comprato tu: dallo a chi vuoi." : "Questo codice non esiste. Controlla come è scritto.";
    return json({ error: out.error, message }, { status: 409 });
  }
  return json({ ok: true, referti: out.referti });
}
