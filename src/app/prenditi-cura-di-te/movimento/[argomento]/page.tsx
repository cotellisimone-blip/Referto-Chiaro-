import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { MovimentoAutovalutazioneView, MovimentoPaginaView } from "@/components/movimento/pagina";
import { FoglioPrimaDiCominciare, PercorsoOtto, QuantoSeduto, TestDelParlare } from "@/components/movimento/strumenti";
import { MOVIMENTO_TUTTI, getMovimentoAutovalutazione, getMovimentoPagina } from "@/content/movimento";
import { NOINDEX_DRAFT, absoluteUrl, breadcrumbLd, indexingEnabled, jsonLd, malattiaIndexable, pageTitle } from "@/lib/seo";

/**
 * Sezione movimento (12/12/2026, «sezione più debole»): /prenditi-cura-di-te/movimento/{argomento}. Bozze: fuori da
 * Google finché un medico dello sport o un fisiatra non le firma, anche con l'indicizzazione accesa.
 */

export function generateStaticParams() {
  return MOVIMENTO_TUTTI.map((argomento) => ({ argomento }));
}

function trova(argomento: string) {
  const p = getMovimentoPagina(argomento);
  if (p) return { tipo: "pagina" as const, p };
  const a = getMovimentoAutovalutazione(argomento);
  if (a) return { tipo: "autovalutazione" as const, a };
  return null;
}

/** Gli strumenti che entrano dentro alcune pagine, subito dopo una sezione. */
const STRUMENTI: Record<string, Record<string, ReactNode>> = {
  "percorso-otto-settimane": { "passo-2": <PercorsoOtto /> },
  "quanto-e-intenso": { parlare: <TestDelParlare /> },
  "lavoro-seduto": { "perche-pesa": <QuantoSeduto /> },
  "prima-di-cominciare": { foglio: <FoglioPrimaDiCominciare /> },
};

export async function generateMetadata({ params }: PageProps<"/prenditi-cura-di-te/movimento/[argomento]">): Promise<Metadata> {
  const { argomento } = await params;
  const x = trova(argomento);
  if (!x) notFound();
  const v = x.tipo === "pagina" ? x.p : x.a;
  return {
    title: pageTitle(v.seoTitle),
    description: v.metaDescription,
    alternates: { canonical: absoluteUrl(`/prenditi-cura-di-te/movimento/${argomento}`) },
    openGraph: { title: v.seoTitle, description: v.metaDescription, type: "article", locale: "it_IT" },
    ...(indexingEnabled() && !malattiaIndexable(v) ? { robots: NOINDEX_DRAFT } : {}),
  };
}

export default async function MovimentoArgomentoPage({ params }: PageProps<"/prenditi-cura-di-te/movimento/[argomento]">) {
  const { argomento } = await params;
  const x = trova(argomento);
  if (!x) notFound();
  const v = x.tipo === "pagina" ? x.p : x.a;
  const url = absoluteUrl(`/prenditi-cura-di-te/movimento/${argomento}`);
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
      about: { "@type": "Thing", name: "Attività fisica" },
      citation: v.fonti.map((f) => ({ "@type": "CreativeWork", name: f.titolo, url: f.url, publisher: f.ente })),
      publisher: { "@type": "Organization", name: "Cura Privata" },
      ...(rivista ? { lastReviewed: rivista.data, reviewedBy: { "@type": "Person", name: rivista.medico, jobTitle: rivista.qualifica, description: rivista.ordine } } : {}),
    },
    breadcrumbLd([
      { name: "Prenditi cura di te", path: "/prenditi-cura-di-te" },
      { name: "Movimento", path: "/prenditi-cura-di-te/movimento" },
      { name: v.porta, path: `/prenditi-cura-di-te/movimento/${argomento}` },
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
      {x.tipo === "pagina" ? <MovimentoPaginaView p={x.p} dopoSezione={STRUMENTI[x.p.slug] ?? {}} /> : <MovimentoAutovalutazioneView a={x.a} />}
    </>
  );
}
