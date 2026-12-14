import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIE_MARKET, categoriaMarket } from "@/content/market";
import { metaDescription, pageTitle } from "@/lib/seo";
import "@/components/market/market.css";
import { CategoriaMarketContenuto } from "@/components/market/categoria-pagina";

/**
 * Una pagina per categoria del Market (5/12/2026, «60 miglioramenti», sezione 2, punti 18 e 19): «Come scegliere …»,
 * con i criteri, i tre prodotti e le domande frequenti. Mai «il migliore»: tre prodotti scelti con regole pubbliche.
 * Briciole Home › Market › categoria e un solo indirizzo ufficiale (canonical); dati strutturati di elenco (ItemList).
 */
export function generateStaticParams() {
  return CATEGORIE_MARKET.map((c) => ({ categoria: c.id }));
}

function titolo(nome: string) {
  return `Come scegliere: ${nome.toLowerCase()}`;
}

export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }): Promise<Metadata> {
  const { categoria } = await params;
  const c = categoriaMarket(categoria);
  if (!c) return {};
  return {
    title: pageTitle(`${titolo(c.nome)}: tre a confronto`.length <= 50 ? `${titolo(c.nome)}: tre a confronto` : titolo(c.nome)),
    description: metaDescription(`${c.nome}: che cosa sono, come leggere l'etichetta, quanto costano al giorno e tre prodotti a confronto. ${c.invito}`),
    alternates: { canonical: `/market/${c.id}` },
  };
}



export default async function CategoriaMarketPage({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const c = categoriaMarket(categoria);
  if (!c) notFound();
  return <CategoriaMarketContenuto c={c} />;
}
