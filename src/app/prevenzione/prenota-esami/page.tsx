import type { Metadata } from "next";
import Link from "next/link";
import { CircleDashed, FileCheck2, FlaskConical, ListChecks } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { PageLd } from "@/components/site/page-ld";

export const metadata: Metadata = {
  title: "Prenota gli esami di base",
  description: "Presto potrai prenotare gli esami di base in un laboratorio vicino a te e ricevere la prima lettura del referto inclusa. Lascia l'email per sapere quando parte.",
  alternates: { canonical: "/prevenzione/prenota-esami" },
};

const PASSI = [
  { icon: ListChecks, title: "Guardi gli esami di base", text: "L'elenco per la tua età, da cui partire con il tuo medico. Gli esami li decidi con lui." },
  { icon: FlaskConical, title: "Prenoti in un laboratorio partner", text: "Vicino a te, al prezzo del laboratorio. Un pacchetto di esami di base costa di solito tra 30 e 80 €, secondo la città e il laboratorio." },
  { icon: FileCheck2, title: "Il referto arriva già spiegato", text: "La prima lettura del referto è inclusa: niente da caricare." },
];

/**
 * S3 (2/12/2026, sì di Simone): prenotare gli esami con laboratori partner, prima lettura inclusa. Oggi al passo 2 la
 * persona esce dal sito per prenotare. Stato: IN PREPARAZIONE finché non c'è un accordo scritto con un laboratorio
 * (nessun nome di laboratorio senza accordo). Prezzo di mercato dei pacchetti di base letto il 2/12/2026: vedi src/domain/convenienza.ts.
 */
export default function Page() {
  return (
    <>
      <PageLd path="/prevenzione/prenota-esami" meta={metadata} name="Prenota gli esami di base" />
      <PageHeader
        section={2}
        eyebrow="Passo 2 · Presto"
        title="Gli esami di base, prenotati e già spiegati."
        lead="Stiamo cercando laboratori partner vicino a te. Prenoti da qui, e quando arriva il referto la prima lettura è già inclusa."
      >
        <p className="mt-6 flex max-w-[40rem] items-start gap-2.5 text-[1.0625rem] font-semibold leading-snug text-ink">
          <CircleDashed aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-warn" />
          In preparazione: oggi non abbiamo ancora laboratori partner.
        </p>
        <p className="mt-6 flex flex-wrap gap-3">
          <a href="#avvisami-esami" className="btn btn-primary btn-lg">
            Avvisami quando parte
          </a>
          <Link href="/prevenzione/esami-di-base" className="btn btn-secondary btn-lg">
            Vedi gli esami di base
          </Link>
        </p>
      </PageHeader>

      <Section id="come" eyebrow="Come funzionerà" title="Tre passi, senza cambiare sito.">
        <ol className="steps">
          {PASSI.map((p, i) => (
            <li key={p.title} className="step">
              <span aria-hidden className="step-num">
                {i + 1}
              </span>
              <div>
                <h3 className="step-title">{p.title}</h3>
                <p className="step-text">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-lg text-ink-soft">
          Gli screening del Servizio sanitario restano gratuiti: li trovi nel{" "}
          <Link href="/prevenzione/calendario" className="link font-semibold">
            calendario della prevenzione
          </Link>
          .
        </p>
      </Section>

      <Section id="avvisami-esami" tone="mist" eyebrow="Lista d'attesa" title="Avvisami quando posso prenotare." lead="Ti scriviamo quando c'è un laboratorio partner nella tua zona.">
        <div className="max-w-2xl">
          <WaitlistForm interest="esami" />
        </div>
        <p className="mt-6 text-lg text-ink-soft">
          Sei un laboratorio?{" "}
          <Link href="/per-le-strutture" className="link font-semibold">
            Scrivici dalla pagina per le strutture
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
