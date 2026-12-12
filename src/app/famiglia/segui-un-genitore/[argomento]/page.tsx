import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GenitorePaginaView } from "@/components/genitore/pagina";
import { GENITORE_PAGINE, getGenitorePagina } from "@/content/genitore";
import { NOINDEX_DRAFT, absoluteUrl, breadcrumbLd, indexingEnabled, jsonLd, malattiaIndexable, pageTitle } from "@/lib/seo";

/**
 * Sezione «Segui un genitore» (12/12/2026, quinta «sezione più debole»): /famiglia/segui-un-genitore/{argomento}. Bozze: fuori da
 * Google finché un medico non rivede il sito, anche con l'indicizzazione accesa.
 */

export function generateStaticParams() {
  return GENITORE_PAGINE.map((p) => ({ argomento: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/famiglia/segui-un-genitore/[argomento]">): Promise<Metadata> {
  const { argomento } = await params;
  const p = getGenitorePagina(argomento);
  if (!p) notFound();
  return {
    title: pageTitle(p.seoTitle),
    description: p.metaDescription,
    alternates: { canonical: absoluteUrl(`/famiglia/segui-un-genitore/${argomento}`) },
    openGraph: { title: p.seoTitle, description: p.metaDescription, type: "article", locale: "it_IT" },
    ...(indexingEnabled() && !malattiaIndexable(p) ? { robots: NOINDEX_DRAFT } : {}),
  };
}

export default async function GenitoreArgomentoPage({ params }: PageProps<"/famiglia/segui-un-genitore/[argomento]">) {
  const { argomento } = await params;
  const p = getGenitorePagina(argomento);
  if (!p) notFound();
  const url = absoluteUrl(`/famiglia/segui-un-genitore/${argomento}`);
  const rivista = p.revisione.stato === "rivista" ? p.revisione : null;
  const ld: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: p.seoTitle,
      headline: `${p.titolo} ${p.em}`,
      description: p.metaDescription,
      url,
      inLanguage: "it-IT",
      dateModified: p.aggiornato,
      audience: { "@type": "PeopleAudience", audienceType: "Pazienti e familiari" },
      about: { "@type": "Thing", name: "Assistere un genitore anziano" },
      citation: p.fonti.map((f) => ({ "@type": "CreativeWork", name: f.titolo, url: f.url, publisher: f.ente })),
      publisher: { "@type": "Organization", name: "Cura Privata" },
      ...(rivista ? { lastReviewed: rivista.data, reviewedBy: { "@type": "Person", name: rivista.medico, jobTitle: rivista.qualifica, description: rivista.ordine } } : {}),
    },
    breadcrumbLd([
      { name: "Famiglia", path: "/famiglia" },
      { name: "Segui un genitore", path: "/famiglia/segui-un-genitore" },
      { name: p.porta, path: `/famiglia/segui-un-genitore/${argomento}` },
    ]),
  ];
  if (p.faq.length)
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.d, acceptedAnswer: { "@type": "Answer", text: f.r } })),
    });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <GenitorePaginaView p={p} />
    </>
  );
}
