import { z } from "zod";
import { readJson, requireRole } from "@/lib/auth/guard";
import { getPhysicianByUser } from "@/domain/cases/repository";
import { getOwnProfile, updateOwnProfile } from "@/domain/physicians/repository";
import { json } from "@/lib/api";
import { onorarioRange, quotaCents } from "@/domain/secondo-parere/prezzi";

export async function GET() {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g.response;
  const p = await getPhysicianByUser(g.user.id);
  if (!p) return json({ error: "no-profile", message: "Nessun profilo medico collegato a questo account." }, { status: 404 });
  return json({ physician: p, profile: await getOwnProfile(p.id), fees: { ...onorarioRange(), quota: quotaCents() }, user: { email: g.user.email, isDemo: g.user.isDemo } });
}

const Line = z.string().trim().min(2).max(160);
const Body = z
  .object({
    bio: z.string().max(900),
    workplace: z.string().max(140),
    city: z.string().max(80),
    years: z.number().int().min(0).max(60),
    cv: z.object({ formazione: z.array(Line).max(8), esperienze: z.array(Line).max(8), temi: z.array(Line).max(8) }).strict(),
    feeCents: z.number().int().min(0).max(100_000),
    responseDays: z.number().int().min(1).max(5),
    weeklyCapacity: z.number().int().min(1).max(50),
    paused: z.boolean(),
  })
  .strict();

/** Il medico aggiorna il proprio profilo pubblico: presentazione, curriculum, onorario (dentro la forchetta), tempi, pausa. */
export async function PUT(req: Request) {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g.response;
  const p = await getPhysicianByUser(g.user.id);
  if (!p) return json({ error: "no-profile" }, { status: 404 });
  const b = await readJson(req, 16_384);
  if ("response" in b) return b.response;
  const parsed = Body.safeParse(b.body);
  if (!parsed.success) return json({ error: "invalid-request", message: "Controlla i campi del profilo." }, { status: 400 });
  return json({ profile: await updateOwnProfile(g.user.id, p.id, parsed.data) });
}
