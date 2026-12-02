import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PageLd } from "@/components/site/page-ld";
import { CalendarioPrevenzione } from "@/components/convenienza/calendario";

export const metadata: Metadata = {
  title: "Calendario della prevenzione per età",
  description: "Scrivi la tua età e scopri quali screening gratuiti del Servizio sanitario ti spettano adesso e quali arriveranno. Senza registrarti, senza salvare nulla.",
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
        lead="Scrivi la tua età: ti diciamo quali screening gratuiti del Servizio sanitario ti spettano adesso e quali arriveranno. Le età possono cambiare un po' da Regione a Regione."
      />
      <Section id="calcola" eyebrow="In dieci secondi" title="Che cosa ti spetta, per la tua età.">
        <CalendarioPrevenzione />
        <p className="mt-8 max-w-3xl text-base text-muted">
          Fonte: programmi di screening oncologici del Servizio sanitario nazionale (Ministero della Salute). Non è un consiglio personale: gli altri esami li decidi con il tuo medico. Vedi anche{" "}
          <Link href="/prevenzione/screening" className="link">
            gli screening spiegati
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
