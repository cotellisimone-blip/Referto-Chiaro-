import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { SpecialitaView } from "@/components/secondo-parere/pagine";
import { DocGrid, QaGrid } from "@/components/secondo-parere/parts";
import { PageLd } from "@/components/site/page-ld";
import { publicPricesEnabled } from "@/domain/offerta";
import { listPublicSpecialists } from "@/domain/physicians/repository";
import { listPublishedQa } from "@/domain/qa/repository";
import { SPECIALITA, specialita } from "@/domain/secondo-parere/specialita";
import { secondoParereEnabled } from "@/lib/medici";
import { metaDescription, pageTitle } from "@/lib/seo";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

/** Una pagina per specialità (6/12/2026): esempi di domande, documenti da allegare, specialisti e domande e risposte. */
export function generateStaticParams() {
  return SPECIALITA.map((s) => ({ specialita: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ specialita: string }> }): Promise<Metadata> {
  const s = specialita((await params).specialita);
  if (!s) return {};
  return {
    title: pageTitle(`Secondo parere in ${s.nome.toLowerCase()}, online e per iscritto`),
    description: metaDescription(`${s.ambito} Carica i documenti, racconta che cosa ti hanno detto e fai le tue domande: ${s.chi} ti risponde con un parere scritto e firmato.`),
    alternates: { canonical: `/secondo-parere/${s.slug}` },
  };
}

async function Specialisti({ slug, prices }: { slug: string; prices: boolean }) {
  await connection();
  return <DocGrid list={await listPublicSpecialists(slug)} prices={prices} attivo />;
}

async function Domande({ slug }: { slug: string }) {
  await connection();
  return <QaGrid list={await listPublishedQa(slug)} />;
}

export default async function SpecialitaPage({ params }: { params: Promise<{ specialita: string }> }) {
  const s = specialita((await params).specialita);
  if (!s) notFound();
  const attivo = secondoParereEnabled();
  const prices = attivo && publicPricesEnabled();
  const meta = await generateMetadata({ params });
  return (
    <>
      <PageLd path={`/secondo-parere/${s.slug}`} meta={meta} name={s.nome} trail={[{ name: "Un secondo parere", path: "/secondo-parere" }]} />
      <SpecialitaView
        s={s}
        attivo={attivo}
        specialisti={
          attivo ? (
            <Suspense fallback={<div className="sp-docs" aria-busy="true" />}>
              <Specialisti slug={s.slug} prices={prices} />
            </Suspense>
          ) : (
            <DocGrid list={[]} prices={false} attivo={false} vuoto={<p className="tm-lead">Presenteremo gli specialisti quando avremo verificato iscrizione, assicurazione e contratto di ciascuno.</p>} />
          )
        }
        domande={
          attivo ? (
            <Suspense fallback={<div className="sp-qa" aria-busy="true" />}>
              <Domande slug={s.slug} />
            </Suspense>
          ) : (
            <QaGrid list={[]} />
          )
        }
      />
    </>
  );
}
