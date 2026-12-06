import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { PageLd } from "@/components/site/page-ld";
import { ProfiloView } from "@/components/secondo-parere/pagine";
import { publicPricesEnabled } from "@/domain/offerta";
import { getPublicPhysician } from "@/domain/physicians/repository";
import { secondoParereEnabled } from "@/lib/medici";
import { metaDescription, pageTitle } from "@/lib/seo";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

/** Il profilo pubblico di uno specialista: lo scrive lui, compare solo dopo le tre verifiche (6/12/2026). */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!secondoParereEnabled()) return {};
  await connection();
  const p = await getPublicPhysician(slug);
  if (!p) return {};
  return {
    title: pageTitle(`${p.displayName}, ${p.specialty.toLowerCase()}: secondo parere scritto`),
    description: metaDescription(p.bio ?? `${p.displayName}, ${p.specialty}. Secondo parere scritto e firmato sui tuoi documenti.`),
    alternates: { canonical: `/secondo-parere/specialisti/${p.slug}` },
    ...(p.isExample ? { robots: { index: false, follow: false } } : {}),
  };
}

async function Profilo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const attivo = secondoParereEnabled();
  if (!attivo) notFound();
  await connection();
  const p = await getPublicPhysician(slug);
  if (!p) notFound();
  const path = `/secondo-parere/specialisti/${p.slug}`;
  return (
    <>
      <PageLd path={path} meta={{ title: `${p.displayName}, ${p.specialty}`, description: p.bio ?? undefined }} name={p.displayName} trail={[{ name: "Un secondo parere", path: "/secondo-parere" }, { name: "Specialisti", path: "/secondo-parere/specialisti" }]} />
      <ProfiloView p={p} prices={publicPricesEnabled()} attivo={attivo} />
    </>
  );
}

export default function ProfiloPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="tm ds" aria-busy="true" style={{ minHeight: "60vh" }} />}>
      <Profilo params={params} />
    </Suspense>
  );
}
