import { z } from "zod";
import { readJson, requireRole } from "@/lib/auth/guard";
import { getPhysicianByUser } from "@/domain/cases/repository";
import { acceptContract } from "@/domain/physicians/repository";
import { CONDIZIONI_VERSIONE } from "@/content/condizioni-specialisti";
import { json } from "@/lib/api";

const Body = z.object({ version: z.string().max(60), accetto: z.literal(true) }).strict();

/** Lo specialista accetta le condizioni nella versione corrente (6/12/2026). Una versione vecchia viene rifiutata. */
export async function POST(req: Request) {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g.response;
  const p = await getPhysicianByUser(g.user.id);
  if (!p) return json({ error: "no-profile" }, { status: 404 });
  const b = await readJson(req, 1024);
  if ("response" in b) return b.response;
  const parsed = Body.safeParse(b.body);
  if (!parsed.success) return json({ error: "invalid-request", message: "Spunta la casella per accettare." }, { status: 400 });
  if (parsed.data.version !== CONDIZIONI_VERSIONE) return json({ error: "stale-version", message: "Le condizioni sono cambiate: ricarica la pagina e rileggile." }, { status: 409 });
  return json({ profile: await acceptContract(g.user.id, p.id, CONDIZIONI_VERSIONE) });
}
