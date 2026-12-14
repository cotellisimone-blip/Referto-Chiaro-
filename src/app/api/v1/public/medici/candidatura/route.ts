import { z } from "zod";
import { json } from "@/lib/api";
import { readJson } from "@/lib/auth/guard";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { applyAsPhysician } from "@/domain/physicians/repository";
import { SPECIALITA_SLUGS } from "@/domain/secondo-parere/specialita";
import { readFlags } from "@/lib/feature-flags";

const Body = z
  .object({
    title: z.enum(["Dott.", "Dott.ssa", "Prof.", "Prof.ssa"]),
    fullName: z.string().trim().min(4).max(80),
    email: z.string().trim().email().max(254),
    phone: z.string().trim().min(6).max(30),
    specialtySlug: z.enum(SPECIALITA_SLUGS as [string, ...string[]]),
    ordine: z.string().trim().min(4).max(120),
    city: z.string().trim().min(2).max(80),
    workplace: z.string().trim().max(140),
    years: z.number().int().min(0).max(60),
    vatNumber: z.string().trim().regex(/^(IT)?\d{11}$/i),
    insurance: z.string().trim().min(3).max(140),
    bio: z.string().trim().max(900),
    feeCents: z.number().int().min(0).max(100_000),
    responseDays: z.number().int().min(1).max(5),
    /** Il medico dichiara che i dati sono veri e accetta l'informativa (bozza) per i professionisti. */
    consent: z.literal(true),
  })
  .strict();

/**
 * Candidatura di uno specialista (6/12/2026). Nessun dato sanitario: solo dati professionali. Il profilo resta
 * invisibile finché l'amministrazione non ha verificato Albo, assicurazione e contratto. Nella versione dimostrativa
 * la candidatura non si salva: la risposta lo dice.
 */
export async function POST(req: Request) {
  const rl = rateLimit(`candidatura:${clientKey(req)}`, Number(process.env.WAITLIST_RATE_LIMIT_PER_10MIN) || 5, 10 * 60_000);
  if (!rl.ok) return json({ error: "rate-limited", message: "Troppe richieste. Riprova tra qualche minuto." }, { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } });
  const b = await readJson(req, 8192);
  if ("response" in b) return b.response;
  const parsed = Body.safeParse(b.body);
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    const message = field === "consent" ? "Serve la tua conferma in fondo al modulo." : field === "vatNumber" ? "La partita IVA ha 11 cifre." : field === "email" ? "Controlla l'indirizzo email." : "Controlla i campi del modulo.";
    return json({ error: "invalid-request", field, message }, { status: 400 });
  }
  if (readFlags().demoMode) return json({ ok: true, demo: true, message: "Versione dimostrativa: la candidatura non è stata salvata." }, { status: 200 });
  const { consent: _c, ...c } = parsed.data;
  void _c;
  const r = await applyAsPhysician(c as Parameters<typeof applyAsPhysician>[0]);
  if (!r.ok) return json({ error: r.error, message: r.error === "exists" ? "Con questo indirizzo esiste già un account: scrivici dalla pagina Contatti." : "Specialità non valida." }, { status: 409 });
  return json({ ok: true, demo: false }, { status: 201 });
}
