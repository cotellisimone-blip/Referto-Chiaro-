import { withSystem } from "@/db/client";
import { isAutomatedAgent } from "@/domain/metrics/bots";
import { destinazione, getProdottoScaffale, inSelezione, scaffaleEsempiVisibili } from "@/content/scaffale";

/**
 * 2/12/2026 (affiliazione con una farmacia online): dallo Scaffale alla farmacia.
 * Conta il clic come totale del giorno (nessun cookie, nessun identificativo, nessun IP) e rimanda alla pagina del
 * prodotto, con il codice del programma di affiliazione quando c'è. «no-referrer»: la farmacia non sa da quale pagina
 * arrivi, perché una pagina sul sonno o sull'intestino direbbe qualcosa di te.
 */
export async function GET(req: Request, ctx: { params: Promise<{ prodotto: string }> }) {
  const { prodotto } = await ctx.params;
  const p = getProdottoScaffale(prodotto);
  const dest = p && (inSelezione(p) || scaffaleEsempiVisibili()) ? destinazione(p) : null;
  if (!dest) return new Response("Prodotto non trovato.", { status: 404, headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" } });
  if (!isAutomatedAgent(req.headers.get("user-agent"), process.env)) {
    try {
      await withSystem((tx) => tx.query("INSERT INTO funnel_daily(day, event, count) VALUES (current_date, 'scaffale-clic', 1) ON CONFLICT (day, event) DO UPDATE SET count = funnel_daily.count + 1"));
    } catch {
      // Il conteggio non deve mai impedire di arrivare alla farmacia.
    }
  }
  return new Response(null, {
    status: 302,
    headers: { location: dest.url, "referrer-policy": "no-referrer", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" },
  });
}
