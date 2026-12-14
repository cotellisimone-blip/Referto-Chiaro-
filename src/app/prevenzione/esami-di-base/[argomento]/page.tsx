import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EsamiPaginaView } from "@/components/esami/pagina";
import { ESAMI_PAGINE, getEsamiPagina } from "@/content/esami";
import { NOINDEX_DRAFT, absoluteUrl, breadcrumbLd, indexingEnabled, jsonLd, malattiaIndexable, pageTitle } from "@/lib/seo";

/**
 * Sezione «Esami di base» (14/12/2026, sesta «sezione più debole»): /prevenzione/esami-di-base/{argomento}. Bozze: fuori da
 * Google finché un medico non rivede il sito, anche con l'indicizzazione accesa.
 */

export function generateStaticParams() {
  return ESAMI_PAGINE.map((p) => ({ argomento: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/prevenzione/esami-di-base/[argomento]">): Promise<Metadata> {
  const { argomento } = await params;
  const p = getEsamiPagina(argomento);
  if (!p) notFound();
  return {
    title: pageTitle(p.seoTitle),
    description: p.metaDescription,
    alternates: { canonical: absoluteUrl(`/prevenzione/esami-di-base/${argomento}`) },
    openGraph: { title: p.seoTitle, description: p.metaDescription, type: "article", locale: "it_IT" },
    ...(indexingEnabled() && !malattiaIndexable(p) ? { robots: NOINDEX_DRAFT } : {}),
  };
}

export default async function EsamiArgomentoPage({ params }: PageProps<"/prevenzione/esami-di-base/[argomento]">) {
  const { argomento } = await params;
  const p = getEsamiPagina(argomento);
  if (!p) notFound();
  const url = absoluteUrl(`/prevenzione/esami-di-base/${argomento}`);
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
      about: { "@type": "Thing", name: "Esami del sangue e delle urine" },
      citation: p.fonti.map((f) => ({ "@type": "CreativeWork", name: f.titolo, url: f.url, publisher: f.ente })),
      publisher: { "@type": "Organization", name: "Cura Privata" },
      ...(rivista ? { lastReviewed: rivista.data, reviewedBy: { "@type": "Person", name: rivista.medico, jobTitle: rivista.qualifica, description: rivista.ordine } } : {}),
    },
    breadcrumbLd([
      { name: "Prevenzione", path: "/prevenzione" },
      { name: "Esami di base", path: "/prevenzione/esami-di-base" },
      { name: p.porta, path: `/prevenzione/esami-di-base/${argomento}` },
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
      <EsamiPaginaView p={p} />
    </>
  );
}
