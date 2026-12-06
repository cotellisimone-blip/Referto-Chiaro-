import { requireRole } from "@/lib/auth/guard";
import { adminListPayouts, payoutsCsv } from "@/domain/cases/scadenze";
import { connectEnabled } from "@/lib/payments/connect";
import { json } from "@/lib/api";

/** Registro degli onorari (6/12/2026): elenco, o CSV per il commercialista con ?formato=csv. */
export async function GET(req: Request) {
  const g = await requireRole(["admin"]);
  if ("response" in g) return g.response;
  const rows = await adminListPayouts(g.user.id);
  if (new URL(req.url).searchParams.get("formato") === "csv") {
    return new Response(payoutsCsv(rows), {
      headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="onorari-cura-privata.csv"`, "cache-control": "no-store" },
    });
  }
  return json({ payouts: rows, connect: connectEnabled() });
}
