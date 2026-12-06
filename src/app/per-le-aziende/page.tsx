import type { Metadata } from "next";
import { Building2, CircleDashed, EyeOff, HeartHandshake, Receipt, X } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { PageLd } from "@/components/site/page-ld";
import { AZIENDE_CENTS_MESE } from "@/domain/convenienza";
import { formatEuro } from "@/domain/offerta";

export const metadata: Metadata = {
  title: "Cura Privata per le aziende",
  description: "Un benefit di welfare: i dipendenti si fanno spiegare i referti e seguono la salute della famiglia. L'azienda paga, i dati restano del dipendente.",
  alternates: { canonical: "/per-le-aziende" },
};

const COSA = [
  { icon: HeartHandshake, title: "Per ogni dipendente, il piano Famiglia", text: "Referti spiegati per sé e per i familiari, diari, promemoria, la scheda di un genitore da seguire." },
  { icon: EyeOff, title: "L'azienda non vede nulla", text: "Nessun dato di salute arriva all'azienda: né chi lo usa, né per che cosa. Solo il numero di attivazioni." },
  { icon: Receipt, title: "Un prezzo semplice", text: `Circa ${formatEuro(AZIENDE_CENTS_MESE)} a dipendente al mese, IVA esclusa. È una base da cui partire insieme.` },
];

const NON = [
  "Non è una polizza e non sostituisce il medico del lavoro o il medico di famiglia.",
  "Non diamo all'azienda informazioni sulla salute di nessuno, nemmeno in forma anonima per reparto.",
  "Oggi non c'è ancora nessuna azienda cliente: è un programma in preparazione.",
];

/**
 * S6 (2/12/2026, sì di Simone): Cura Privata come benefit di welfare aziendale. Un cliente vale centinaia di persone.
 * Stato: IN PREPARAZIONE (serve un contratto tipo, parere dell'avvocato e del commercialista). Il prezzo è una base di
 * trattativa (src/domain/convenienza.ts). Regola ferma: l'azienda non vede mai dati di salute dei dipendenti.
 */
export default function Page() {
  return (
    <>
      <PageLd path="/per-le-aziende" meta={metadata} name="Per le aziende" />
      <PageHeader
        eyebrow="Per le aziende"
        title="Un benefit che i dipendenti usano davvero."
        lead="Referti spiegati in parole semplici e la salute della famiglia in ordine, offerti dall'azienda. I dati restano solo del dipendente."
      >
        <p className="mt-6 flex max-w-[40rem] items-start gap-2.5 text-[1.0625rem] font-semibold leading-snug text-ink">
          <CircleDashed aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-warn" />
          Programma in preparazione: cerchiamo le prime aziende con cui partire.
        </p>
        <p className="mt-6">
          <a href="#contatto-aziende" className="btn btn-primary btn-lg">
            Parliamone
          </a>
        </p>
      </PageHeader>
      <Section id="cosa" eyebrow="Che cosa offriamo" title="Semplice per voi, utile per loro.">
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-5 lg:grid-cols-3" data-testid="aziende-offerta">
          {COSA.map(({ icon: Icon, title, text }) => (
            <li key={title} className="tile-card">
              <span aria-hidden className="tile-ico">
                <Icon />
              </span>
              <div>
                <h3 className="tile-card-title">{title}</h3>
                <p className="tile-card-text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex max-w-3xl items-start gap-2.5 text-lg text-ink-soft">
          <Building2 aria-hidden className="mt-1 h-5 w-5 shrink-0 text-teal" />
          Ogni dipendente riceve un codice personale: attiva il suo spazio da solo, con i suoi consensi.
        </p>
      </Section>
      <Section id="non" eyebrow="Per chiarezza" title="Che cosa non facciamo." size="md">
        <div className="excl-card max-w-[52rem]">
          <ul className="check-list text-ink-soft">
            {NON.map((x) => (
              <li key={x}>
                <span aria-hidden className="cross-dot">
                  <X />
                </span>
                {x}
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section id="contatto-aziende" tone="mist" eyebrow="Contatto" title="Lasciateci un contatto." lead="Non vincolante: vi scriviamo per una prima chiacchierata. Non scrivete dati di salute di nessuno.">
        <div className="max-w-2xl">
          <WaitlistForm interest="aziende" />
        </div>
      </Section>
    </>
  );
}
