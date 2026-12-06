import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { SpecialistiView } from "@/components/secondo-parere/pagine";
import { DocGrid } from "@/components/secondo-parere/parts";
import { PageLd } from "@/components/site/page-ld";
import { publicPricesEnabled } from "@/domain/offerta";
import { listPublicSpecialists } from "@/domain/physicians/repository";
import { specialita } from "@/domain/secondo-parere/specialita";
import { secondoParereEnabled } from "@/lib/medici";
import { pageTitle } from "@/lib/seo";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

export const metadata: Metadata = {
  title: pageTitle("Gli specialisti del secondo parere"),
  description: "Specialisti iscritti all’Albo e verificati, con curriculum, onorario e tempi di risposta. Scegli a chi chiedere il tuo secondo parere scritto.",
  alternates: { canonical: "/secondo-parere/specialisti" },
};

type SP = Promise<Record<string, string | string[] | undefined>>;

async function Elenco({ searchParams }: { searchParams: SP }) {
  const raw = (await searchParams).specialita;
  const s = specialita(typeof raw === "string" ? raw : null);
  await connection();
  const attivo = secondoParereEnabled();
  const list = attivo ? await listPublicSpecialists(s?.slug ?? null) : [];
  return (
    <SpecialistiView current={s?.slug ?? null}>
      <DocGrid list={list} prices={attivo && publicPricesEnabled()} attivo={attivo} />
    </SpecialistiView>
  );
}

export default function SpecialistiPage({ searchParams }: { searchParams: SP }) {
  return (
    <>
      <PageLd path="/secondo-parere/specialisti" meta={metadata} name="Specialisti" trail={[{ name: "Un secondo parere", path: "/secondo-parere" }]} />
      <Suspense fallback={<div className="tm ds" aria-busy="true" style={{ minHeight: "60vh" }} />}>
        <Elenco searchParams={searchParams} />
      </Suspense>
    </>
  );
}
