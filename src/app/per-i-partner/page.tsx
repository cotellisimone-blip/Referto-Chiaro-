import type { Metadata } from "next";
import { CircleDashed, Layers, ShieldCheck, Tags, X } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { PageLd } from "@/components/site/page-ld";
import { PARTNER_CENTS_LETTURA } from "@/domain/convenienza";
import { formatEuro } from "@/domain/offerta";

export const metadata: Metadata = {
  title: "Per assicurazioni e partner",
  description: "Assicurazioni, banche, operatori di welfare: la lettura dei referti di Cura Privata dentro i vostri pacchetti salute, con il vostro nome accanto al nostro.",
  alternates: { canonical: "/per-i-partner" },
};

const COSA = [
  { icon: Layers, title: "Il pezzo che manca ai vostri pacchetti", text: "I vostri clienti hanno consulti e secondi pareri; noi aggiungiamo il referto spiegato riga per riga, con il foglio per il medico." },
  { icon: Tags, title: "Prezzo all'ingrosso", text: `Da circa ${formatEuro(PARTNER_CENTS_LETTURA)} a lettura, IVA esclusa, secondo i volumi. È una base da cui partire.` },
  { icon: ShieldCheck, title: "I dati restano del cliente", text: "Il partner non riceve referti né spiegazioni: solo il numero di letture, per la fattura." },
];

const NON = ["Nessuna diagnosi e nessuna valutazione del rischio per la vostra assunzione o i vostri prezzi.", "Nessun dato di salute ai partner, nemmeno aggregato per profilo.", "Oggi non abbiamo accordi attivi: è un programma in preparazione."];

/**
 * S8 (2/12/2026, sì di Simone): invece di combattere i pacchetti salute (es. abbonamenti da 3–7 € al mese con consulti
 * e secondi pareri), diventarne il pezzo mancante. Stato: IN PREPARAZIONE (trattative, contratti, avvocato).
 */
export default function Page() {
  return (
    <>
      <PageLd path="/per-i-partner" meta={metadata} name="Per assicurazioni e partner" />
      <PageHeader
        eyebrow="Per i partner"
        title="La lettura dei referti, dentro i vostri pacchetti."
        lead="Assicurazioni, banche, operatori di welfare e telemedicina: offrite ai vostri clienti il referto spiegato in parole semplici."
      >
        <p className="mt-6 flex max-w-[40rem] items-start gap-2.5 text-[1.0625rem] font-semibold leading-snug text-ink">
          <CircleDashed aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-warn" />
          Programma in preparazione: nessun accordo attivo.
        </p>
        <p className="mt-6">
          <a href="#contatto-partner" className="btn btn-primary btn-lg">
            Parliamone
          </a>
        </p>
      </PageHeader>
      <Section id="cosa" eyebrow="Che cosa offriamo" title="Un servizio in più, senza costruirlo.">
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-5 lg:grid-cols-3" data-testid="partner-offerta">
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
      <Section id="contatto-partner" tone="mist" eyebrow="Contatto" title="Lasciateci un contatto." lead="Non vincolante. Non scrivete dati di salute di nessuno.">
        <div className="max-w-2xl">
          <WaitlistForm interest="partner" />
        </div>
      </Section>
    </>
  );
}
