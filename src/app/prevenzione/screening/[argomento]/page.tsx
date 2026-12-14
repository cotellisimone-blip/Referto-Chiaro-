import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScreeningPaginaView } from "@/components/screening/pagina";
import { SCREENING_PAGINE, getScreeningPagina } from "@/content/screening";
import { NOINDEX_DRAFT, absoluteUrl, breadcrumbLd, indexingEnabled, jsonLd, malattiaIndexable, pageTitle } from "@/lib/seo";

/**
 * Sezione screening (12/12/2026, quarta «sezione più debole»): /prevenzione/screening/{argomento}. Bozze: fuori da
 * Google finché un medico non rivede il sito, anche con l'indicizzazione accesa.
 */

export function generateStaticParams() {
  return SCREENING_PAGINE.map((p) => ({ argomento: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/prevenzione/screening/[argomento]">): Promise<Metadata> {
  const { argomento } = await params;
  const p = getScreeningPagina(argomento);
  if (!p) notFound();
  return {
    title: pageTitle(p.seoTitle),
    description: p.metaDescription,
    alternates: { canonical: absoluteUrl(`/prevenzione/screening/${argomento}`) },
    openGraph: { title: p.seoTitle, description: p.metaDescription, type: "article", locale: "it_IT" },
    ...(indexingEnabled() && !malattiaIndexable(p) ? { robots: NOINDEX_DRAFT } : {}),
  };
}

export default async function ScreeningArgomentoPage({ params }: PageProps<"/prevenzione/screening/[argomento]">) {
  const { argomento } = await params;
  const p = getScreeningPagina(argomento);
  if (!p) notFound();
  const url = absoluteUrl(`/prevenzione/screening/${argomento}`);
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
      about: { "@type": "MedicalProcedure", name: "Screening oncologico", procedureType: "Diagnostic" },
      citation: p.fonti.map((f) => ({ "@type": "CreativeWork", name: f.titolo, url: f.url, publisher: f.ente })),
      publisher: { "@type": "Organization", name: "Cura Privata" },
      ...(rivista ? { lastReviewed: rivista.data, reviewedBy: { "@type": "Person", name: rivista.medico, jobTitle: rivista.qualifica, description: rivista.ordine } } : {}),
    },
    breadcrumbLd([
      { name: "Prevenzione", path: "/prevenzione" },
      { name: "Screening", path: "/prevenzione/screening" },
      { name: p.porta, path: `/prevenzione/screening/${argomento}` },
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
      <ScreeningPaginaView p={p} />
    </>
  );
}
