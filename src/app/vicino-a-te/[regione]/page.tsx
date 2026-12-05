import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TemaPage } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import { metaDescription, pageTitle } from "@/lib/seo";
import "@/components/strumenti-salute/strumenti.css";
import "@/components/vicino/vicino.css";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { RegioneBox } from "@/components/vicino/regione-box";
import { Esenzioni, Fascicolo, FonteRegioni, Mappa, ProntoSoccorso, Tempi } from "@/components/vicino/blocchi";
import { REGIONI, REGIONI_VERIFICA, getRegione } from "@/content/regioni";

/**
 * Una pagina per Regione (5/12/2026, «60 miglioramenti» 3.20): «Prenotare esami in Lombardia», con il CUP online, il
 * Fascicolo, il 116117 e le regole nazionali (tempi d'attesa, esenzioni, pronto soccorso). Gli indirizzi sono quelli
 * verificati in src/content/regioni.ts; niente numeri di telefono che non abbiamo controllato.
 */
export function generateStaticParams() {
  return REGIONI.map((r) => ({ regione: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ regione: string }> }): Promise<Metadata> {
  const { regione } = await params;
  const r = getRegione(regione);
  if (!r) return {};
  return {
    title: pageTitle(`Prenotare esami ${r.in}: CUP online, Fascicolo, guardia medica`),
    description: metaDescription(`${r.nome}: dove prenotare esami e visite online, come entrare nel Fascicolo sanitario, la guardia medica e il 116117, i tempi d'attesa e le esenzioni dal ticket. Gratis.`),
    alternates: { canonical: `/vicino-a-te/${r.slug}` },
  };
}

export default async function RegionePage({ params }: { params: Promise<{ regione: string }> }) {
  const { regione } = await params;
  const r = getRegione(regione);
  if (!r) notFound();
  const meta = { title: `Prenotare esami ${r.in}`, description: `CUP online, Fascicolo sanitario e guardia medica ${r.in}.` };
  return (
    <>
      <PageLd path={`/vicino-a-te/${r.slug}`} meta={meta} name={`Vicino a te: ${r.nome}`} trail={[{ name: "Vicino a te", path: "/vicino-a-te" }]} />
      <TemaPage
        tono="vi"
        icona="vi"
        kicker={`Vicino a te · ${r.nome}`}
        titolo={`Il servizio pubblico ${r.in},`}
        em="spiegato."
        lead={`Dove prenotare esami e visite online, come entrare nel Fascicolo sanitario, chi chiamare di notte. Più le regole che valgono in tutta Italia: tempi d’attesa, esenzioni, pronto soccorso.`}
        bozzaTesto={`Gli indirizzi ${r.in} sono stati verificati il ${REGIONI_VERIFICA}. Per i dettagli della tua zona conta il sito della tua ${r.asl}.`}
        sezioni={[]}
        dopo={
          <>
            <SezioneStrumento id="regione" kicker={r.nome} titolo={`Prenotare e il Fascicolo ${r.in}`}>
              <RegioneBox r={r} pagina={false} />
              <FonteRegioni data={REGIONI_VERIFICA} />
            </SezioneStrumento>
            <Mappa />
            <Tempi />
            <Esenzioni />
            <Fascicolo />
            <ProntoSoccorso />
          </>
        }
        azioni={[
          { href: "/vicino-a-te", label: "Tutto Vicino a te", primary: true },
          { href: "/prevenzione/screening", label: "Gli screening gratuiti" },
          { href: "/lettura-referti", label: "Ho già un referto" },
        ]}
      />
    </>
  );
}
