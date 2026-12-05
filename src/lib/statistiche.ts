/**
 * Statistiche senza cookie (5/12/2026, punto 18 dei «20 punti»): Plausible, che non usa cookie e non raccoglie dati
 * personali, quindi non serve il banner (Garante privacy, linee guida cookie 2021, strumenti di analisi anonimi).
 * Si accende con il dominio del sito; con un Plausible ospitato da noi si cambia anche lo script.
 *
 *   PLAUSIBLE_DOMAIN="curaprivata.it"
 *   PLAUSIBLE_SRC="https://plausible.io/js/script.js"   (facoltativo; per un'istanza propria, il suo indirizzo)
 *
 * Gli stessi eventi del funnel interno (src/components/site/track.tsx) arrivano a Plausible come «eventi personalizzati»,
 * così il percorso visita → caricamento → pagamento si vede anche nel suo pannello. Plausible riceve solo l'indirizzo
 * della pagina (nell'area personale: numeri casuali, mai nomi di esami o valori) e il sito di provenienza.
 */
type Env = Record<string, string | undefined>;

export interface Statistiche {
  domain: string;
  src: string;
  origin: string;
}

export function statistiche(env: Env = process.env): Statistiche | null {
  const domain = env.PLAUSIBLE_DOMAIN?.trim().toLowerCase();
  if (!domain || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) return null;
  const src = env.PLAUSIBLE_SRC?.trim() || "https://plausible.io/js/script.js";
  try {
    const u = new URL(src);
    if (u.protocol !== "https:") return null;
    return { domain, src: u.toString(), origin: u.origin };
  } catch {
    return null;
  }
}
