import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VALORI, getValore, valoreHref } from "@/content/valori";
import { NOINDEX_DRAFT, absoluteUrl, indexingEnabled, pageTitle, valoreIndexable } from "@/lib/seo";
import { ValoreArticle } from "@/components/valori/valore-article";

/**
 * 5/12/2026 (punto 3 dei «20 punti»): una pagina per ogni valore che la gente cerca («TSH alto»). In cima la risposta
 * breve (punto 4: è il formato che Google e gli assistenti citano), poi fattori, esami letti insieme, quando non
 * aspettare, domande per il medico e, in fondo, la lettura del proprio referto.
 */
export function generateStaticParams() {
  return VALORI.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getValore(slug);
  if (!v) return {};
  return {
    title: pageTitle(v.seoTitle),
    description: v.metaDescription,
    alternates: { canonical: absoluteUrl(valoreHref(v.slug)) },
    openGraph: { title: v.seoTitle, description: v.metaDescription, type: "article", locale: "it_IT" },
    ...(indexingEnabled() && !valoreIndexable(v) ? { robots: NOINDEX_DRAFT } : {}),
  };
}

export default async function ValorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getValore(slug);
  if (!v) notFound();
  return <ValoreArticle v={v} />;
}
