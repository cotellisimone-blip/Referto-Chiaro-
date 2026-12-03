/**
 * Lo Scaffale: integratori e probiotici dei negozi partner, sempre segnati come pubblicità.
 *
 * 22/11/2026 (Simone, thread «Rendere più chiari progetto e offerta»): «vorrei creare delle affiliazioni con altri
 * negozi… intanto metti dei prodotti che trovi online che ti piacciono così da provare la grafica».
 *
 * QUESTI PRODOTTI SONO ESEMPI (`esempio: true`): prodotti veri, venduti davvero nelle farmacie online indicate, scelti
 * solo per provare la grafica. Nessuna di queste aziende o farmacie è un partner e nessun collegamento è un'affiliazione.
 * Niente foto dei prodotti (diritti delle aziende): il barattolo è il nostro disegno. Niente prezzi (cambiano ogni giorno
 * e non li controlliamo) né frasi sulla salute: le spiegazioni restano nelle schede degli integratori.
 *
 * Il giorno delle affiliazioni: per ogni negozio si mette in `affiliateUrl` il collegamento con il codice del
 * programma di affiliazione (resta `url` come pagina pulita) e si toglie `esempio`. Spegnere tutti gli esempi:
 * SCAFFALE_ESEMPI="false".
 */
import { farmaciaPartner, linkAffiliato } from "./affiliazione";
import { PRODOTTI_MARKET } from "./market";

export type NegozioScaffale = {
  /** Nome del negozio online, come lo scrive lui. */
  nome: string;
  /** La pagina del prodotto nel negozio. */
  url: string;
  /** Il collegamento con il codice di affiliazione, quando c'è il contratto. Finché è null si usa `url`. */
  affiliateUrl: string | null;
};

export type ProdottoScaffale = {
  id: string;
  /** 3/12/2026: la categoria del Market (src/content/market.ts). */
  categoria: string;
  /** La scheda dei nostri integratori che va letta prima (src/content/integratori.ts), quando c'è. */
  scheda?: string;
  /** 3/12/2026 (Simone): per ogni categoria una «scelta Cura Privata» e due alternative. */
  ruolo: "scelta" | "alternativa";
  marca: string;
  nome: string;
  formato: string;
  /** Solo per la scelta: perché l'abbiamo scelta, con fatti del prodotto (forma, confezione), mai effetti su di te. */
  perche?: string;
  negozi: NegozioScaffale[];
  /**
   * 2/12/2026: la pagina del prodotto nella farmacia partner (src/content/affiliazione.ts). Quando c'è, e la farmacia è
   * configurata, il prodotto entra nella selezione vera e il collegamento passa dal programma di affiliazione.
   */
  partnerUrl?: string | null;
  /** true = nessun contratto ancora firmato: il collegamento va alla pagina pulita, senza commissione. */
  esempio: boolean;
};

/** 3/12/2026: i prodotti stanno nel Market (src/content/market.ts), una scelta e due alternative per categoria. */
export const PRODOTTI_SCAFFALE: ProdottoScaffale[] = PRODOTTI_MARKET;

/** Dove porta il collegamento di un prodotto: la farmacia partner con l'affiliazione, oppure il primo negozio dell'esempio. */
export function destinazione(p: ProdottoScaffale, env: Record<string, string | undefined> = process.env): { url: string; negozio: string; affiliato: boolean } | null {
  const partner = farmaciaPartner(env);
  const aff = partner && p.partnerUrl ? linkAffiliato(p.partnerUrl, partner) : null;
  if (partner && aff) return { url: aff, negozio: partner.nome, affiliato: true };
  const n = p.negozi[0];
  return n ? { url: linkNegozio(n), negozio: n.nome, affiliato: false } : null;
}

/** true se il prodotto è nella selezione vera: farmacia partner configurata e pagina del prodotto sul suo dominio. */
export function inSelezione(p: ProdottoScaffale, env: Record<string, string | undefined> = process.env): boolean {
  return destinazione(p, env)?.affiliato === true;
}

/** Gli esempi si vedono finché SCAFFALE_ESEMPI non è "false" (letto alla build). */
export function scaffaleEsempiVisibili(): boolean {
  const v = process.env.NEXT_PUBLIC_SCAFFALE_ESEMPI ?? process.env.SCAFFALE_ESEMPI;
  return v !== "false";
}

/** I prodotti da mostrare: tutti, oppure quelli collegati a una scheda. Vuoto se gli esempi sono spenti. */
export function prodottiScaffale(scheda?: string): ProdottoScaffale[] {
  const list = PRODOTTI_SCAFFALE.filter((p) => inSelezione(p) || scaffaleEsempiVisibili());
  return scheda ? list.filter((p) => p.scheda === scheda) : list;
}

/** Il collegamento da usare: quello di affiliazione quando c'è, altrimenti la pagina del prodotto. */
export function linkNegozio(n: NegozioScaffale): string {
  return n.affiliateUrl ?? n.url;
}

/** I tre prodotti di una categoria: prima la scelta Cura Privata, poi le alternative. */
export function prodottiDellaCategoria(categoria: string): ProdottoScaffale[] {
  const list = PRODOTTI_SCAFFALE.filter((p) => p.categoria === categoria && (inSelezione(p) || scaffaleEsempiVisibili()));
  return [...list.filter((p) => p.ruolo === "scelta"), ...list.filter((p) => p.ruolo !== "scelta")];
}

export function getProdottoScaffale(id: string): ProdottoScaffale | null {
  return PRODOTTI_SCAFFALE.find((p) => p.id === id) ?? null;
}
