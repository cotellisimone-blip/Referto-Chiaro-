import type { Metadata } from "next";
import Link from "next/link";
import { CircleDashed, Gift, MapPin, MessageCircleQuestion, Store } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { PageLd } from "@/components/site/page-ld";
import { formatEuro, firstRefertoCents } from "@/domain/offerta";

export const metadata: Metadata = {
  title: "Farmacie amiche e codici regalo",
  description: "Hai una cartolina con un codice della farmacia, del medico o dell'azienda? Il primo referto spiegato è gratis. Sei una farmacia di Brescia? Scrivici.",
  alternates: { canonical: "/farmacie-amiche" },
};

const PERSONA = [
  { icon: Gift, title: "Ricevi la cartolina", text: "Al banco della farmacia, dal tuo medico o dalla tua azienda. Sopra c'è un codice." },
  { icon: MessageCircleQuestion, title: "Carichi il referto", text: "Dal tuo spazio, come sempre. Controlli i valori uno per uno." },
  { icon: Store, title: "Scrivi il codice al momento di pagare", text: `Il primo referto costa 0 € invece di ${formatEuro(firstRefertoCents())}. Vale una volta per persona.` },
];

/**
 * S7 + P7 (2/12/2026, sì di Simone): farmacie amiche a Brescia (prova) e codici che regalano il primo referto.
 * I codici veri si attivano solo dopo un accordo scritto (PARTNER_CODES); in dimostrazione valgono FARMACIA-PROVA,
 * MEDICO-PROVA, AZIENDA-PROVA. Nessun nome di farmacia senza accordo. Per la farmacia: commissione o scambio da definire.
 */
export default function Page() {
  return (
    <>
      <PageLd path="/farmacie-amiche" meta={metadata} name="Farmacie amiche" />
      <PageHeader
        eyebrow="Codice regalo"
        title="Il primo referto, regalato da chi ti conosce."
        lead="La tua farmacia, il tuo medico o la tua azienda ti hanno dato un codice? Il primo referto spiegato è gratis."
      >
        <p className="mt-6 flex flex-wrap gap-3">
          <Link href="/lettura-referti" className="btn btn-primary btn-lg">
            Carica un referto
          </Link>
          <a href="#per-le-farmacie" className="btn btn-secondary btn-lg">
            Sono una farmacia
          </a>
        </p>
      </PageHeader>

      <Section id="come" eyebrow="Come funziona" title="Tre passi, nessun costo.">
        <ol className="steps">
          {PERSONA.map((p, i) => (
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
        <div className="mt-8 max-w-md rounded-[var(--radius-lg)] border-2 border-dashed border-teal/50 bg-paper p-6" data-testid="cartolina">
          <p className="eyebrow">Cartolina di esempio</p>
          <p className="mt-2 text-[1.375rem] font-extrabold leading-tight text-ink">Il tuo primo referto spiegato, gratis.</p>
          <p className="mt-3 text-[1.0625rem] text-ink-soft">Codice</p>
          <p className="tabular text-[1.75rem] font-extrabold tracking-wider text-teal">FARMACIA-PROVA</p>
          <p className="mt-3 text-base text-muted">Codice dimostrativo: funziona solo in questa versione di prova.</p>
        </div>
      </Section>

      <Section id="per-le-farmacie" tone="mist" eyebrow="Per le farmacie" title="Farmacie amiche, a partire da Brescia." lead="Al banco vi chiedono «che cosa vuol dire questo valore?». Una cartolina con il vostro codice dà al cliente una spiegazione ordinata da portare al medico.">
        <ul className="mb-8 grid max-w-3xl gap-3 text-[1.0625rem] text-ink">
          <li className="flex items-start gap-2.5">
            <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-teal" /> Partiamo con poche farmacie di Brescia, come prova.
          </li>
          <li className="flex items-start gap-2.5">
            <CircleDashed aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-warn" /> In preparazione: oggi nessuna farmacia è partner. Le condizioni (commissione o scambio) le definiamo insieme.
          </li>
        </ul>
        <div className="max-w-2xl">
          <WaitlistForm interest="farmacie" />
        </div>
      </Section>
    </>
  );
}
