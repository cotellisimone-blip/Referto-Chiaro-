import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PageLd } from "@/components/site/page-ld";
import { CheCosaMiSpetta } from "@/components/screening/strumenti";
import "@/components/strumenti-salute/strumenti.css";
import "@/components/stress/stress.css";
import "@/components/screening/screening.css";

export const metadata: Metadata = {
  title: "Calendario della prevenzione per età",
  description: "Scrivi l’anno di nascita e scopri quali screening gratuiti ti spettano adesso, quando torna il prossimo invito, con il promemoria nel calendario. Gratis.",
  alternates: { canonical: "/prevenzione/calendario" },
};

/** S5 (2/12/2026, sì di Simone): il calendario degli screening gratuiti per età. Gratis, fa tornare ogni anno. */
export default function Page() {
  return (
    <>
      <PageLd path="/prevenzione/calendario" meta={metadata} name="Calendario della prevenzione" />
      <PageHeader
        section={2}
        eyebrow="Passo 2 · Gratis"
        title="Il tuo calendario della prevenzione."
        lead="Scrivi l’anno di nascita: ti diciamo quali screening gratuiti ti spettano adesso e quali arriveranno, anche per un familiare. Segna l’ultimo esame e sai quando torna l’invito."
      />
      <Section id="calcola" eyebrow="In dieci secondi" title="Che cosa ti spetta, per la tua età.">
        <div className="ht-sc scr">
          <CheCosaMiSpetta />
        </div>
        <p className="mt-8 max-w-3xl text-base text-muted">
          Fonti: programmi di screening del Servizio sanitario nazionale (ISS) e di Regione Lombardia, letti il 12/12/2026. Non è un consiglio personale: gli altri esami li decidi con il tuo medico. Vedi anche{" "}
          <Link href="/prevenzione/screening" className="link">
            gli screening spiegati, uno per uno
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
