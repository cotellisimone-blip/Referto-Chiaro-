import { requireRole } from "@/lib/auth/guard";
import { getPhysicianByUser } from "@/domain/cases/repository";
import { setOwnPhoto } from "@/domain/physicians/repository";
import { json } from "@/lib/api";

/**
 * La foto del profilo la carica il medico (Simone, 6/12/2026): JPEG, PNG o WEBP fino a 1,5 MB, riconosciuti dai byte.
 * Il corpo è il file stesso. DELETE la toglie.
 */
export async function POST(req: Request) {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g.response;
  const p = await getPhysicianByUser(g.user.id);
  if (!p) return json({ error: "no-profile" }, { status: 404 });
  if (p.isExample) return json({ error: "example-profile", message: "I profili di esempio non hanno foto: una persona inventata sembrerebbe vera." }, { status: 403 });
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > 1_600_000) return json({ error: "too-large", message: "La foto supera 1,5 MB." }, { status: 413 });
  const bytes = new Uint8Array(await req.arrayBuffer());
  const r = await setOwnPhoto(g.user.id, p.id, bytes);
  if (!r.ok) return json({ error: r.error, message: r.error === "too-large" ? "La foto supera 1,5 MB." : "Il file non è una foto JPEG, PNG o WEBP." }, { status: 400 });
  return json({ ok: true });
}

export async function DELETE() {
  const g = await requireRole(["physician"]);
  if ("response" in g) return g.response;
  const p = await getPhysicianByUser(g.user.id);
  if (!p) return json({ error: "no-profile" }, { status: 404 });
  await setOwnPhoto(g.user.id, p.id, null);
  return json({ ok: true });
}
