import type { Metadata } from "next";
import Link from "next/link";
import { CircleDashed, FileText, Languages, UserCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { PageLd } from "@/components/site/page-ld";
import { LINGUE } from "@/domain/convenienza";
import { formatEuro, priceCents } from "@/domain/offerta";

export const metadata: Metadata = {
  title: "Il referto spiegato nella tua lingua",
  description: "Analisi fatte in Italia, ma l'italiano non è la tua lingua? Presto il referto spiegato in inglese, rumeno, arabo, spagnolo, ucraino e cinese.",
  alternates: { canonical: "/referto-nella-tua-lingua" },
};

const COME = [
  { icon: FileText, title: "Carichi il referto italiano", text: "Un PDF o una foto, come oggi. I numeri restano quelli del documento, in cifre." },
  { icon: Languages, title: "Scegli la lingua", text: "La spiegazione, le domande per il medico e la guida arrivano nella tua lingua." },
  { icon: UserCheck, title: "Il foglio per il medico resta in italiano", text: "Così il tuo medico in Italia lo legge senza fatica, e tu capisci che cosa c'è scritto." },
];

/**
 * S1 (2/12/2026, sì di Simone): il referto spiegato nella lingua di chi lo riceve. Nessun concorrente italiano lo fa.
 * Stato: IN PREPARAZIONE. Prima del lancio servono controlli di sicurezza dei testi anche in ogni lingua (oggi le regole
 * che bloccano le frasi da diagnosi funzionano in italiano) e la revisione di una persona madrelingua per ciascuna.
 * Qui si raccolgono le email per lingua (interest «lingue»).
 */
export default function Page() {
  return (
    <>
      <PageLd path="/referto-nella-tua-lingua" meta={metadata} name="Il referto nella tua lingua" />
      <PageHeader
        eyebrow="Presto"
        title="Il referto spiegato nella tua lingua."
        lead={`Hai fatto le analisi in Italia, ma l'italiano non è la tua lingua? Ti spieghiamo il referto in sei lingue, allo stesso prezzo: ${formatEuro(priceCents("capisci"))}.`}
      >
        <p className="mt-6 flex max-w-[40rem] items-start gap-2.5 text-[1.0625rem] font-semibold leading-snug text-ink">
          <CircleDashed aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-warn" />
          In preparazione: ogni lingua parte solo dopo la revisione di una persona madrelingua.
        </p>
        <p className="mt-6">
          <a href="#avvisami-lingua" className="btn btn-primary btn-lg">
            Avvisami quando parte
          </a>
        </p>
      </PageHeader>

      <Section id="lingue" eyebrow="Sei lingue" title="Per chi vive in Italia e parla un'altra lingua.">
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3" data-testid="lingue">
          {LINGUE.map((l) => (
            <li key={l.code} className="tile-card" data-lingua={l.code}>
              <div className="min-w-0">
                <p className="tile-card-title">
                  {l.native} <span className="font-semibold text-muted">· {l.name}</span>
                </p>
                <p className="tile-card-text" lang={l.code} dir={l.dir}>
                  {l.hello}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-base text-muted">Le frasi qui sopra sono una prima bozza: prima del lancio le rilegge una persona madrelingua.</p>
      </Section>

      <Section id="come" eyebrow="Come funzionerà" title="Tre passi, come oggi." size="md">
        <ol className="steps">
          {COME.map((p, i) => (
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
        <p className="mt-6 text-lg text-ink-soft">
          Intanto puoi già farti spiegare il referto in italiano:{" "}
          <Link href="/lettura-referti" className="link font-semibold">
            come funziona
          </Link>
          .
        </p>
      </Section>

      <Section id="avvisami-lingua" tone="mist" eyebrow="Lista d'attesa" title="Avvisami quando parte la mia lingua." lead="Ti scriviamo una volta sola, quando il servizio è pronto.">
        <div className="max-w-2xl">
          <WaitlistForm interest="lingue" />
        </div>
      </Section>
    </>
  );
}
