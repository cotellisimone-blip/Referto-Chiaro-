import { pageTitle } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Gift, KeyRound, LockKeyhole, Sparkles } from "lucide-react";
import { PageLd } from "@/components/site/page-ld";
import { PACCHETTO_REFERTI, pacchettoDisplay, regaloEnabled } from "@/domain/convenienza";
import "@/components/market/market.css";

/**
 * Regala referti spiegati (3/12/2026, punto B1 della lista «più vendibile», sì di Simone a tutto). Pensato per Natale:
 * a un genitore, a chi fa gli esami spesso. Chi compra riceve un codice; chi lo usa ha i referti nel proprio spazio.
 * Nessun dato sanitario passa da chi regala a chi riceve.
 */
export const metadata: Metadata = {
  title: pageTitle("Regala referti spiegati"),
  description: "Un regalo utile: tre referti spiegati in parole semplici, da usare quando servono. Ricevi un codice da dare a chi vuoi; i referti non scadono.",
  alternates: { canonical: "/regala" },
};

const PASSI = [
  { icon: Gift, t: "Compri il regalo", d: "Dal tuo spazio, in un minuto. Si paga una volta." },
  { icon: KeyRound, t: "Ricevi un codice", d: "Lo trovi nel tuo spazio, pronto da copiare: scrivilo in un biglietto o mandalo in un messaggio." },
  { icon: Sparkles, t: "Chi lo riceve lo usa", d: "Lo scrive nel suo spazio e ha i referti spiegati. Non scadono." },
];

export default function RegalaPage() {
  if (!regaloEnabled()) notFound();
  const p = pacchettoDisplay();
  return (
    <div className="mk" data-testid="regala">
      <PageLd path="/regala" meta={metadata} name="Regala referti spiegati" />
      <header className="mk-hero">
        <div className="mk-wrap">
          <p className="mk-kicker">
            <Gift aria-hidden /> Un regalo che serve
          </p>
          <h1 className="mk-h1">
            Regala {PACCHETTO_REFERTI} referti spiegati.
            <em>A chi ti sta a cuore.</em>
          </h1>
          <p className="mk-lead">
            Ai tuoi genitori, a chi fa gli esami spesso, a chi ogni volta ti manda la foto del referto per chiederti che cosa vuol dire. {PACCHETTO_REFERTI} spiegazioni in
            parole semplici, valore per valore, con le domande da portare al medico.
          </p>
          <ul className="mk-stats">
            <li>
              <b>{p.amount}</b> una volta
            </li>
            <li>
              <b>{PACCHETTO_REFERTI}</b> referti
            </li>
            <li>
              <b>0</b> scadenze
            </li>
          </ul>
          <div className="mk-cta">
            <Link href="/accedi?next=/area-personale/acquisti%23regala" className="mk-btn mk-btn-gold" data-testid="regala-cta">
              Regala ora <ArrowRight aria-hidden />
            </Link>
            <Link href="/referti/esempio" className="mk-btn mk-btn-ghost">
              Guarda un referto spiegato
            </Link>
          </div>
        </div>
      </header>

      <section className="mk-sez" aria-labelledby="come-h">
        <div className="mk-wrap">
          <div className="mk-sez-head">
            <h2 id="come-h" className="mk-h2">
              Come funziona, <em>in tre passi.</em>
            </h2>
          </div>
          <ol className="mk-steps">
            {PASSI.map(({ icon: Icon, t, d }, i) => (
              <li key={t}>
                <small>
                  <Icon aria-hidden /> Passo {i + 1}
                </small>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
          <div className="mk-att mk-att-wide">
            <LockKeyhole aria-hidden />
            <span className="mk-p mk-p-tight">
              <b>La privacy di chi riceve:</b> tu non vedrai mai i suoi referti, né saprai quando li usa. Il regalo è suo.
            </span>
          </div>
          <p className="mk-foot">
            Cura Privata spiega i referti, non fa diagnosi e non sostituisce il medico. Hai ricevuto un codice? Lo usi dal tuo spazio, in{" "}
            <Link href="/accedi?next=/area-personale/acquisti">Acquisti e regali</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
