import { isUuid, requireUser } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { withUser } from "@/db/client";
import { loadDocumentFile } from "@/providers/upload/db-encrypted";

/**
 * 19/12/2026: la foto caricata, solo per chi l'ha caricata, per mostrarne il ritaglio accanto a ogni valore nella conferma.
 * Solo immagini (JPEG, PNG, WebP): per i PDF con testo le righe sono già quelle scritte dal laboratorio.
 * Il file resta cifrato nel database; qui si apre per la sola risposta, senza cache.
 */
export async function GET(_req: Request, ctx: RouteContext<"/api/v1/area/documents/[id]/originale">) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const { id } = await ctx.params;
  if (!isUuid(id)) return json({ error: "not-found" }, { status: 404 });
  // La sicurezza a livello di riga (RLS) fa vedere solo i file dell'utente collegato.
  const file = await withUser(g.user.id, (tx) => loadDocumentFile(tx, id)).catch(() => null);
  if (!file || file.mimeType === "application/pdf") return json({ error: "not-found" }, { status: 404 });
  return new Response(new Uint8Array(file.bytes), {
    headers: {
      "Content-Type": file.mimeType,
      "Cache-Control": "private, no-store",
      "Content-Disposition": "inline",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
