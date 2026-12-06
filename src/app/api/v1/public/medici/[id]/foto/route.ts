import { isUuid } from "@/lib/auth/guard";
import { getPhysicianPhoto } from "@/domain/physicians/repository";

/** La foto pubblica di uno specialista verificato, caricata da lui. Cache lunga: l'indirizzo cambia con la versione. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) return new Response("Not found", { status: 404 });
  const p = await getPhysicianPhoto(id);
  if (!p) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(p.bytes), { headers: { "Content-Type": p.mime, "Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff" } });
}
