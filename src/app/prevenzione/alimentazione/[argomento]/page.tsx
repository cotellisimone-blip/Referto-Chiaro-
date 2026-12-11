import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlimPaginaView } from "@/components/alimentazione/pagina";
import { ALIM_PAGINE, alimHref, getAlimPagina } from "@/content/alimentazione";
import { NOINDEX_DRAFT, absoluteUrl, breadcrumbLd, indexingEnabled, jsonLd, malattiaIndexable, pageTitle } from "@/lib/seo";

/**
 * Percorso alimentazione (11/12/2026): /prevenzione/alimentazione/{tappa o dieta}. Bozze: fuori da Google finché un
 * medico non le firma, anche con l'indicizzazione accesa.
 */

export function generateStaticParams() {
  return ALIM_PAGINE.map((p) => ({ argomento: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/prevenzione/alimentazione/[argomento]">): Promise<Metadata> {
  const { argomento } = await params;
  const p = getAlimPagina(argomento);
  if (!p) notFound();
  return {
    title: pageTitle(p.seoTitle),
    description: p.metaDescription,
    alternates: { canonical: absoluteUrl(alimHref(p.slug)) },
    openGraph: { title: p.seoTitle, description: p.metaDescription, type: "article", locale: "it_IT" },
    ...(indexingEnabled() && !malattiaIndexable(p) ? { robots: NOINDEX_DRAFT } : {}),
  };
}

export default async function AlimentazioneArgomentoPage({ params }: PageProps<"/prevenzione/alimentazione/[argomento]">) {
  const { argomento } = await params;
  const p = getAlimPagina(argomento);
  if (!p) notFound();
  const url = absoluteUrl(alimHref(p.slug));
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
      about: { "@type": "Thing", name: p.tipo === "dieta" ? p.porta : "Alimentazione" },
      citation: p.fonti.map((f) => ({ "@type": "CreativeWork", name: f.titolo, url: f.url, publisher: f.ente })),
      publisher: { "@type": "Organization", name: "Cura Privata" },
      ...(rivista ? { lastReviewed: rivista.data, reviewedBy: { "@type": "Person", name: rivista.medico, jobTitle: rivista.qualifica, description: rivista.ordine } } : {}),
    },
    breadcrumbLd([
      { name: "Prevenzione", path: "/prevenzione" },
      { name: "Alimentazione", path: "/prevenzione/alimentazione" },
      { name: p.porta, path: alimHref(p.slug) },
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
      <AlimPaginaView p={p} />
    </>
  );
}
