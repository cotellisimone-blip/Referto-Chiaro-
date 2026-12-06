import { z } from "zod";
import { createHash, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { withSystem } from "@/db/client";
import { BETA_COOKIE, betaSegnalazioni, betaTester, SEGNALAZIONE_TIPI } from "@/lib/beta";
import { clientKey } from "@/lib/rate-limit";
import { rateLimitShared } from "@/lib/rate-limit-shared";
import { json } from "@/lib/api";

const KINDS = SEGNALAZIONE_TIPI.map((t) => t.id) as [string, ...string[]];
const Body = z
  .object({
    kind: z.enum(KINDS),
    message: z.string().trim().min(3).max(1500),
    page: z.string().trim().min(1).max(300),
    viewport: z.string().max(40).optional(),
  })
  .strict();

/**
 * Segnalazioni dei tester (6/12/2026): che cosa è successo, su quale pagina, con quale schermo. Niente dati sanitari
 * richiesti, nessuna email; il nome è quello del codice beta, se c'è. Solo quando la beta o le segnalazioni sono accese.
 */
export async function POST(req: Request) {
  if (!betaSegnalazioni()) return json({ error: "non-disponibile" }, { status: 404 });
  const key = createHash("sha256").update(`segnala:${clientKey(req)}`).digest("base64url").slice(0, 22);
  if (!(await rateLimitShared(`segnala:${key}`, 20, 10 * 60_000)).ok) return json({ error: "rate-limited", message: "Hai mandato molte segnalazioni: riprova tra qualche minuto." }, { status: 429 });
  let body: unknown = null;
  try {
    body = JSON.parse((await req.text()).slice(0, 4000));
  } catch {
    return json({ error: "invalid-request" }, { status: 400 });
  }
  const parsed = Body.safeParse(body);
  if (!parsed.success) return json({ error: "invalid-request", message: "Scrivi almeno qualche parola." }, { status: 400 });
  const tester = await betaTester((await cookies()).get(BETA_COOKIE)?.value);
  const page = parsed.data.page.startsWith("/") ? parsed.data.page.split("#")[0] : "/";
  await withSystem((tx) =>
    tx.query("INSERT INTO beta_feedback(id, page, kind, message, tester, viewport) VALUES ($1, $2, $3, $4, $5, $6)", [randomUUID(), page.slice(0, 300), parsed.data.kind, parsed.data.message, tester?.name ?? null, parsed.data.viewport ?? null]),
  );
  return json({ ok: true }, { status: 201 });
}
