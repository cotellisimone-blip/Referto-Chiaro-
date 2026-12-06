import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { DomandeView } from "@/components/secondo-parere/pagine";
import { QaGrid } from "@/components/secondo-parere/parts";
import { PageLd } from "@/components/site/page-ld";
import { listPublishedQa } from "@/domain/qa/repository";
import { specialita } from "@/domain/secondo-parere/specialita";
import { secondoParereEnabled } from "@/lib/medici";
import { pageTitle } from "@/lib/seo";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

export const metadata: Metadata = {
  title: pageTitle("Domande e risposte degli specialisti"),
  description: "Dubbi veri di altre persone, pubblicati con il loro permesso e riscritti perché nessuno sia riconoscibile, con la risposta firmata dallo specialista.",
  alternates: { canonical: "/secondo-parere/domande-e-risposte" },
};

type SP = Promise<Record<string, string | string[] | undefined>>;

async function Elenco({ searchParams }: { searchParams: SP }) {
  const raw = (await searchParams).specialita;
  const s = specialita(typeof raw === "string" ? raw : null);
  await connection();
  const list = secondoParereEnabled() ? await listPublishedQa(s?.slug ?? null) : [];
  return (
    <DomandeView current={s?.slug ?? null}>
      <QaGrid list={list} />
    </DomandeView>
  );
}

export default function DomandePage({ searchParams }: { searchParams: SP }) {
  return (
    <>
      <PageLd path="/secondo-parere/domande-e-risposte" meta={metadata} name="Domande e risposte" trail={[{ name: "Un secondo parere", path: "/secondo-parere" }]} />
      <Suspense fallback={<div className="tm ds" aria-busy="true" style={{ minHeight: "60vh" }} />}>
        <Elenco searchParams={searchParams} />
      </Suspense>
    </>
  );
}
