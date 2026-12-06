import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { PageLd } from "@/components/site/page-ld";
import { DomandaView } from "@/components/secondo-parere/pagine";
import { getPublishedQa } from "@/domain/qa/repository";
import { secondoParereEnabled } from "@/lib/medici";
import { metaDescription, pageTitle } from "@/lib/seo";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  if (!secondoParereEnabled()) return {};
  await connection();
  const q = await getPublishedQa((await params).slug);
  if (!q) return {};
  return {
    title: pageTitle(q.title),
    description: metaDescription(q.question),
    alternates: { canonical: `/secondo-parere/domande-e-risposte/${q.slug}` },
    ...(q.isExample ? { robots: { index: false, follow: false } } : {}),
  };
}

async function Voce({ params }: { params: Promise<{ slug: string }> }) {
  if (!secondoParereEnabled()) notFound();
  await connection();
  const q = await getPublishedQa((await params).slug);
  if (!q) notFound();
  const path = `/secondo-parere/domande-e-risposte/${q.slug}`;
  return (
    <>
      <PageLd path={path} meta={{ title: q.title, description: q.question }} name={q.title} trail={[{ name: "Un secondo parere", path: "/secondo-parere" }, { name: "Domande e risposte", path: "/secondo-parere/domande-e-risposte" }]} />
      <DomandaView q={q} attivo />
    </>
  );
}

export default function DomandaPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="tm ds" aria-busy="true" style={{ minHeight: "60vh" }} />}>
      <Voce params={params} />
    </Suspense>
  );
}
