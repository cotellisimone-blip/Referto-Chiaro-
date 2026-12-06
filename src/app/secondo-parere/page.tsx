import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { SecondoParereView } from "@/components/secondo-parere/landing";
import { DocGrid, QaGrid, faqParere } from "@/components/secondo-parere/parts";
import { PageLd } from "@/components/site/page-ld";
import { CONFRONTO, confrontoEnabled } from "@/domain/convenienza";
import { publicPricesEnabled } from "@/domain/offerta";
import { listPublicSpecialists } from "@/domain/physicians/repository";
import { listPublishedQa } from "@/domain/qa/repository";
import { quotaCents, totaleMaxCents, totaleMinCents } from "@/domain/secondo-parere/prezzi";
import { nomiMedici } from "@/content/medici";
import { readFlags } from "@/lib/feature-flags";
import { secondoParereEnabled } from "@/lib/medici";
import { pageTitle } from "@/lib/seo";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

export const metadata: Metadata = {
  title: pageTitle("Secondo parere medico online, scritto da uno specialista"),
  description: secondoParereEnabled()
    ? "Carichi referti e lettere, racconti che cosa ti hanno detto e fai le tue domande: uno specialista verificato ti risponde per iscritto, con un parere firmato. Paghi solo dopo il suo sì."
    : "In arrivo: il secondo parere scritto di uno specialista verificato, sui tuoi referti e sulle tue domande. Lascia l’email: ti avvisiamo quando parte.",
  alternates: { canonical: "/secondo-parere" },
};

async function Specialisti({ prices }: { prices: boolean }) {
  await connection();
  const list = await listPublicSpecialists();
  return <DocGrid list={list.slice(0, 6)} prices={prices} attivo />;
}

async function Domande() {
  await connection();
  return <QaGrid list={await listPublishedQa()} limit={4} />;
}

/**
 * «Un secondo parere» (6/12/2026): la sezione 4 del percorso, la piattaforma degli specialisti. Simone e Sara:
 * niente medico di base in video, solo secondo parere specialistico per iscritto.
 */
export default function SecondoParerePage() {
  const attivo = secondoParereEnabled();
  const prices = publicPricesEnabled() && attivo;
  const demo = readFlags().demoMode;
  return (
    <>
      <PageLd
        path="/secondo-parere"
        meta={metadata}
        name="Un secondo parere"
        faq={faqParere(attivo)}
        service={
          prices
            ? {
                name: "Secondo parere specialistico scritto",
                description: "Parere scritto e firmato da uno specialista verificato, sui documenti e sulle domande del paziente. Non è una visita.",
                offers: [
                  { name: "Secondo parere, prezzo minimo", cents: totaleMinCents(), description: `Onorario dello specialista più ${quotaCents() / 100} € di servizio` },
                  { name: "Secondo parere, prezzo massimo", cents: totaleMaxCents() },
                ],
              }
            : undefined
        }
      />
      <SecondoParereView
        attivo={attivo}
        prices={prices}
        demo={demo}
        nomiSmistamento={nomiMedici()}
        confronto={prices && confrontoEnabled() ? CONFRONTO.parere.mercato : null}
        specialisti={
          attivo ? (
            <Suspense fallback={<div className="sp-docs" aria-busy="true" />}>
              <Specialisti prices={prices} />
            </Suspense>
          ) : (
            <DocGrid
              list={[]}
              prices={false}
              attivo={false}
              vuoto={<p className="tm-lead">Lavoreremo solo con specialisti iscritti all’Ordine e verificati, ciascuno con il suo profilo e il suo curriculum. Li presenteremo quando avremo i contratti firmati.</p>}
            />
          )
        }
        domande={
          attivo ? (
            <Suspense fallback={<div className="sp-qa" aria-busy="true" />}>
              <Domande />
            </Suspense>
          ) : (
            <QaGrid list={[]} />
          )
        }
      />
    </>
  );
}
