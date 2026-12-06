import { z } from "zod";
import { createHash } from "node:crypto";
import { BETA_COOKIE, betaCookieFor } from "@/lib/beta";
import { clientKey } from "@/lib/rate-limit";
import { rateLimitShared } from "@/lib/rate-limit-shared";
import { json } from "@/lib/api";

const Body = z.object({ codice: z.string().trim().min(4).max(40) }).strict();

/** Ingresso alla beta chiusa: un codice valido dà un cookie firmato per 60 giorni. Limite: 10 tentativi ogni 10 minuti. */
export async function POST(req: Request) {
  const key = createHash("sha256").update(`beta:${clientKey(req)}`).digest("base64url").slice(0, 22);
  if (!(await rateLimitShared(`beta:${key}`, 10, 10 * 60_000)).ok) return json({ error: "rate-limited", message: "Troppi tentativi. Riprova tra qualche minuto." }, { status: 429 });
  let body: unknown = null;
  try {
    body = JSON.parse((await req.text()).slice(0, 400));
  } catch {
    return json({ error: "invalid-request" }, { status: 400 });
  }
  const parsed = Body.safeParse(body);
  if (!parsed.success) return json({ error: "invalid-request", message: "Scrivi il codice che hai ricevuto." }, { status: 400 });
  const cookie = await betaCookieFor(parsed.data.codice);
  if (!cookie) return json({ error: "codice", message: "Questo codice non è valido. Controlla di averlo scritto come nel messaggio." }, { status: 403 });
  const res = json({ ok: true });
  const secure = process.env.COOKIE_INSECURE === "true" ? "" : " Secure;";
  res.headers.append("set-cookie", `${BETA_COOKIE}=${cookie}; Path=/; Max-Age=${60 * 86400}; HttpOnly;${secure} SameSite=Lax`);
  return res;
}
