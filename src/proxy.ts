import { NextResponse, type NextRequest } from "next/server";
import { GUIDES } from "@/content/guides";
import { GLOSSARY } from "@/content/glossario";
import { isDoctorApi, mediciEnabled } from "@/lib/medici";
import { MALATTIE } from "@/content/malattie";
import { INTEGRATORI } from "@/content/integratori";
import { AUTOVALUTAZIONI, SONNO_PAGINE } from "@/content/sonno";
import { DIARI } from "@/domain/diari/catalogo";
import { CATEGORIE_MARKET, schedeBrevi } from "@/content/market";
import { REGIONI } from "@/content/regioni";
import { SPECIALITA_SLUGS } from "@/domain/secondo-parere/specialita";
import { BETA_COOKIE, betaChiusa, betaLibero, betaTester } from "@/lib/beta";

/**
 * 27/11/2026 (fase 1): gli elenchi chiusi di ogni sezione con pagine per voce. Un indirizzo che non è nell'elenco
 * riceve un vero 404 anche alla prima visita (prima malattie, diari, integratori e sonno rispondevano 200 la prima volta).
 */
const SLUGS: Record<string, Set<string>> = {
  guide: new Set(GUIDES.map((g) => g.slug)),
  glossario: new Set(GLOSSARY.map((e) => e.slug)),
  malattie: new Set(MALATTIE.filter((m) => m.slug !== "sonno").map((m) => m.slug)),
  // 5/12/2026: anche le schede brevi delle categorie del Market senza scheda completa.
  integratori: new Set([...INTEGRATORI.map((i) => i.slug), ...schedeBrevi().map((c) => c.id)]),
  market: new Set(CATEGORIE_MARKET.map((c) => c.id)),
  "vicino-a-te": new Set(REGIONI.map((r) => r.slug)),
  diari: new Set(DIARI.map((d) => d.slug)),
  // 6/12/2026: le specialità del secondo parere e le sue pagine fisse.
  "secondo-parere": new Set([...SPECIALITA_SLUGS, "specialisti", "domande-e-risposte", "richiedi", "prova", "opengraph-image"]),
  "prenditi-cura-di-te/sonno": new Set([...SONNO_PAGINE.map((p) => p.slug), ...AUTOVALUTAZIONI.map((a) => a.slug)]),
};

/**
 * Le pagine di guide e glossario sono prerenderizzate per gli slug noti. Per uno slug sconosciuto
 * il rendering parziale risponderebbe 200 con il contenuto «non trovato»: qui restituiamo un vero 404,
 * che conta per i motori di ricerca e per i link rotti.
 */
export async function proxy(req: NextRequest) {
  // 6/12/2026: beta chiusa. Senza un codice valido ogni pagina porta a /beta e le API rispondono 401. Mai indicizzata.
  if (betaChiusa()) {
    const path = req.nextUrl.pathname;
    if (!betaLibero(path) && !(await betaTester(req.cookies.get(BETA_COOKIE)?.value))) {
      if (path.startsWith("/api/")) return NextResponse.json({ error: "beta", message: "Versione di prova riservata." }, { status: 401, headers: { "x-robots-tag": "noindex, nofollow" } });
      const to = new URL("/beta", req.url);
      if (path !== "/") to.searchParams.set("da", path + req.nextUrl.search);
      return NextResponse.redirect(to, { headers: { "x-robots-tag": "noindex, nofollow" } });
    }
    const res = route(req);
    res.headers.set("x-robots-tag", "noindex, nofollow");
    return res;
  }
  return route(req);
}

function route(req: NextRequest): NextResponse {
  // 14/11/2026: senza medici (src/lib/medici.ts) i loro endpoint non esistono: 404, non un pulsante nascosto.
  if (req.nextUrl.pathname.startsWith("/api/")) {
    if (!mediciEnabled() && isDoctorApi(req.nextUrl.pathname)) {
      return NextResponse.json({ error: "non-disponibile", message: "I servizi con un medico non sono attivi." }, { status: 404 });
    }
    return NextResponse.next();
  }
  // Ciclo 3, fase 2: l'area personale riceve il percorso richiesto, così il login riporta lì e non alla pagina iniziale.
  if (req.nextUrl.pathname.startsWith("/area-personale")) {
    const headers = new Headers(req.headers);
    headers.set("x-cp-path", req.nextUrl.pathname);
    return NextResponse.next({ request: { headers } });
  }
  const m = req.nextUrl.pathname.match(/^\/(guide|glossario|malattie|integratori|diari|market|vicino-a-te|secondo-parere|prenditi-cura-di-te\/sonno)\/([^/]+)\/?$/);
  if (!m) return NextResponse.next();
  let slug = m[2];
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // Indirizzo malformato: non è nell'elenco.
  }
  if (SLUGS[m[1]].has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/pagina-non-trovata", req.url), { status: 404 });
}

/**
 * 6/12/2026: con la beta chiusa il cancello deve vedere ogni pagina, quindi il proxy gira su tutto tranne i file
 * statici di Next. Le regole qui sopra valgono come prima: un indirizzo che non le riguarda passa senza cambiamenti.
 */
export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
