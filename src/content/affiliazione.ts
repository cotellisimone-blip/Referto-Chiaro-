/**
 * L'affiliazione con UNA farmacia online (2/12/2026, «continua» di Simone dopo le proposte sui concorrenti).
 *
 * Come funziona: la farmacia partner ci dà un programma di affiliazione (di solito su una rete come Awin o TradeTracker).
 * Ogni prodotto della «selezione Cura Privata» ha la sua pagina nella farmacia; il collegamento passa da /vai/{prodotto},
 * che conta il clic (solo un totale del giorno, nessun dato della persona) e poi apre la farmacia con il codice del
 * programma. Chi compra paga il prezzo della farmacia; a noi va una commissione. Lo diciamo sempre, accanto al link.
 *
 * Regole che non cambiano:
 *  - mai un prodotto accanto ai valori del referto, nel report o nella guida personale (test: tests/unit/affiliazione.test.ts);
 *  - la selezione la firma un farmacista con nome e iscrizione all'Ordine: finché non c'è, il sito lo dice;
 *  - niente prezzi scritti da noi, niente frasi sulla salute: le spiegazioni stanno nelle schede degli integratori;
 *  - verso la farmacia non mandiamo la pagina da cui arrivi (Referrer-Policy: no-referrer): una pagina sul sonno o
 *    sull'intestino direbbe qualcosa di te.
 *
 * Configurazione, solo dopo il contratto firmato:
 *  AFFILIATE_FARMACIA_NOME="Nome della farmacia"
 *  AFFILIATE_FARMACIA_DOMINIO="www.farmacia.it"            (si accettano solo pagine di questo dominio)
 *  AFFILIATE_FARMACIA_LINK="https://rete.example/click?id=123&url={url}"   ({url} = pagina del prodotto, codificata)
 *  FARMACISTA_SELEZIONE="Dott.ssa Nome Cognome|Ordine dei Farmacisti di Brescia n. 1234|2026-12-15"
 */

type Env = Record<string, string | undefined>;

export interface FarmaciaPartner {
  nome: string;
  dominio: string;
  /** Modello del collegamento di affiliazione, con {url} al posto della pagina del prodotto. */
  link: string;
}

export interface FarmacistaSelezione {
  nome: string;
  iscrizione: string;
  /** Data della revisione, AAAA-MM-GG. */
  data: string;
}

/** La farmacia partner, se configurata per intero; altrimenti null (lo Scaffale mostra solo esempi). */
export function farmaciaPartner(env: Env = process.env): FarmaciaPartner | null {
  const awin = linkAwin(env);
  // Con Awin (Redcare) bastano i due numeri del programma: nome e dominio sono già quelli del Market.
  const nome = env.AFFILIATE_FARMACIA_NOME?.trim() || (awin ? "Redcare" : undefined);
  const dominio = env.AFFILIATE_FARMACIA_DOMINIO?.trim().toLowerCase() || (awin ? "www.redcare.it" : undefined);
  const link = env.AFFILIATE_FARMACIA_LINK?.trim() || awin || undefined;
  if (!nome || !dominio || !link || !link.startsWith("https://") || !link.includes("{url}")) return null;
  return { nome: nome.slice(0, 60), dominio, link };
}

/**
 * 5/12/2026 (punto 12 dei «20 punti»): il collegamento di Awin, la rete su cui sta Redcare. Dopo l'approvazione del
 * programma bastano due numeri dal pannello di Awin:
 *   AWIN_MERCHANT_ID="12345"    (il numero del programma Redcare, «Advertiser ID»)
 *   AWIN_PUBLISHER_ID="67890"   (il nostro numero di publisher)
 * Il formato è quello dei «deep link» di Awin: cread.php con awinmid, awinaffid e ued (la pagina, codificata).
 */
export function linkAwin(env: Env = process.env): string | null {
  const mid = env.AWIN_MERCHANT_ID?.trim();
  const aff = env.AWIN_PUBLISHER_ID?.trim();
  if (!mid || !aff || !/^\d{1,10}$/.test(mid) || !/^\d{1,10}$/.test(aff)) return null;
  return `https://www.awin1.com/cread.php?awinmid=${mid}&awinaffid=${aff}&clickref=cura-privata&ued={url}`;
}

/** Il farmacista che ha firmato la selezione, se c'è. Formato: «nome|iscrizione|AAAA-MM-GG». */
export function farmacistaSelezione(env: Env = process.env): FarmacistaSelezione | null {
  const [nome, iscrizione, data] = (env.FARMACISTA_SELEZIONE ?? "").split("|").map((x) => x.trim());
  if (!nome || !iscrizione || !/^\d{4}-\d{2}-\d{2}$/.test(data ?? "")) return null;
  return { nome: nome.slice(0, 80), iscrizione: iscrizione.slice(0, 120), data: data! };
}

/** true se la pagina è https e sta esattamente sul dominio della farmacia partner. */
export function paginaDellaFarmacia(url: string, p: FarmaciaPartner): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.toLowerCase() === p.dominio;
  } catch {
    return false;
  }
}

/** Il collegamento di affiliazione per una pagina della farmacia partner; null se la pagina non è sua. */
export function linkAffiliato(url: string, p: FarmaciaPartner): string | null {
  return paginaDellaFarmacia(url, p) ? p.link.replace("{url}", encodeURIComponent(url)) : null;
}

/** La frase accanto a ogni link di affiliazione (trasparenza: chi guadagna e quanto paghi tu). */
export const AVVISO_AFFILIAZIONE = "Link di affiliazione: se compri, la farmacia ci riconosce una piccola commissione. Per te il prezzo non cambia.";

export function firmaSelezione(f: FarmacistaSelezione | null): string {
  if (!f) return "Selezione in attesa della firma di un farmacista: prima dell'apertura la rivede e la firma, con nome e iscrizione all'Ordine.";
  const d = new Date(`${f.data}T12:00:00Z`).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
  return `Selezione rivista da ${f.nome}, farmacista (${f.iscrizione}), il ${d}.`;
}
