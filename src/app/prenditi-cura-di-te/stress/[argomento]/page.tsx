import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StressPaginaView, StressAutovalutazioneView } from "@/components/stress/pagina";
import { PercorsoGesti } from "@/components/stress/strumenti";
import { STRESS_TUTTI, getStressAutovalutazione, getStressPagina } from "@/content/stress";
import { NOINDEX_DRAFT, absoluteUrl, breadcrumbLd, indexingEnabled, jsonLd, malattiaIndexable, pageTitle } from "@/lib/seo";

/**
 * Sezione stress (11/12/2026, «sezione più debole»): /prenditi-cura-di-te/stress/{argomento}. Bozze: fuori da Google
 * finché uno psicologo o uno psichiatra non le firma, anche con l'indicizzazione accesa.
 */

export function generateStaticParams() {
  return STRESS_TUTTI.map((argomento) => ({ argomento }));
}

function trova(argomento: string) {
  const p = getStressPagina(argomento);
  if (p) return { tipo: "pagina" as const, p };
  const a = getStressAutovalutazione(argomento);
  if (a) return { tipo: "autovalutazione" as const, a };
  return null;
}

export async function generateMetadata({ params }: PageProps<"/prenditi-cura-di-te/stress/[argomento]">): Promise<Metadata> {
  const { argomento } = await params;
  const x = trova(argomento);
  // notFound() anche qui: i metadati si risolvono prima dello streaming, così l'indirizzo sbagliato risponde 404.
  if (!x) notFound();
  const v = x.tipo === "pagina" ? x.p : x.a;
  return {
    title: pageTitle(v.seoTitle),
    description: v.metaDescription,
    alternates: { canonical: absoluteUrl(`/prenditi-cura-di-te/stress/${argomento}`) },
    openGraph: { title: v.seoTitle, description: v.metaDescription, type: "article", locale: "it_IT" },
    ...(indexingEnabled() && !malattiaIndexable(v) ? { robots: NOINDEX_DRAFT } : {}),
  };
}

export default async function StressArgomentoPage({ params }: PageProps<"/prenditi-cura-di-te/stress/[argomento]">) {
  const { argomento } = await params;
  const x = trova(argomento);
  if (!x) notFound();
  const v = x.tipo === "pagina" ? x.p : x.a;
  const url = absoluteUrl(`/prenditi-cura-di-te/stress/${argomento}`);
  const rivista = v.revisione.stato === "rivista" ? v.revisione : null;
  const ld: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: v.seoTitle,
      headline: `${v.titolo} ${v.em}`,
      description: v.metaDescription,
      url,
      inLanguage: "it-IT",
      dateModified: v.aggiornato,
      audience: { "@type": "PeopleAudience", audienceType: "Pazienti e familiari" },
      about: { "@type": "MedicalCondition", name: "Stress psicologico" },
      citation: v.fonti.map((f) => ({ "@type": "CreativeWork", name: f.titolo, url: f.url, publisher: f.ente })),
      publisher: { "@type": "Organization", name: "Cura Privata" },
      ...(rivista ? { lastReviewed: rivista.data, reviewedBy: { "@type": "Person", name: rivista.medico, jobTitle: rivista.qualifica, description: rivista.ordine } } : {}),
    },
    breadcrumbLd([
      { name: "Prenditi cura di te", path: "/prenditi-cura-di-te" },
      { name: "Stress", path: "/prenditi-cura-di-te/stress" },
      { name: v.porta, path: `/prenditi-cura-di-te/stress/${argomento}` },
    ]),
  ];
  if (x.tipo === "pagina" && x.p.faq.length)
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: x.p.faq.map((f) => ({ "@type": "Question", name: f.d, acceptedAnswer: { "@type": "Answer", text: f.r } })),
    });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      {x.tipo === "pagina" ? <StressPaginaView p={x.p} dopoSezione={x.p.slug === "percorso-due-settimane" ? { "passo-2": <PercorsoGesti /> } : {}} /> : <StressAutovalutazioneView a={x.a} />}
    </>
  );
}
