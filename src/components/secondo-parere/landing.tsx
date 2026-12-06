import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, BadgeCheck, Clock, FlaskConical, Lock, Route } from "lucide-react";
import { PercorsoSezioni } from "@/components/sezioni/parts";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { daLabel, GIORNI_MAX } from "@/domain/secondo-parere/prezzi";
import { isVetrina, VETRINA_TRY } from "@/domain/offerta";
import { mediciEnabled } from "@/lib/medici";
import { BandaMedici, FaqParere, Fiducia, FoglioParere, LetteraParere, Passi, PrezzoDueVoci, RegolaNonPer, RICHIEDI_HREF, PARERE_BASE, SpecialitaGrid } from "./parts";
import "./sp.css";

/**
 * La pagina del secondo parere (6/12/2026, Simone: «deve essere davvero la più straordinaria»). Una sola vista per il
 * sito e per l'anteprima: gli specialisti e le domande arrivano come blocchi già pronti (dal server, o d'esempio).
 * Spenta (ENABLE_SECONDO_PARERE), tutto al futuro, senza prezzi, con la lista d'attesa.
 */
export function SecondoParereView({
  attivo,
  prices,
  demo,
  nomiSmistamento,
  specialisti,
  domande,
  confronto,
}: {
  attivo: boolean;
  prices: boolean;
  demo: boolean;
  /** «Sara, Elena e Riccardo»: i medici del gruppo che smistano le richieste. */
  nomiSmistamento: string;
  specialisti: ReactNode;
  domande: ReactNode;
  confronto?: string | null;
}) {
  // In vetrina (SITE_PROFILE=vetrina) il servizio si mostra e si prova nella demo, ma non si richiede: lista d'attesa.
  const vetrina = isVetrina();
  const richiedi = attivo && !vetrina;
  return (
    <div className="tm ds sp-page">
      <section className="sp-hero" aria-labelledby="sp-titolo">
        <div className="tm-wrap">
          <PercorsoSezioni current={4} />
        </div>
        <div className="tm-wrap sp-hero-g">
          <div>
            <p className="sp-tag">
              <b>4</b> Un secondo parere{attivo ? null : <span className="sp-tag-soon"> · In arrivo</span>}
            </p>
            <h1 id="sp-titolo">
              Un altro specialista, <em>che ti risponde per iscritto.</em>
            </h1>
            <p className="tm-lead">
              {attivo
                ? "Una diagnosi che non ti convince, un intervento proposto, una cura su cui hai un dubbio. Carichi i referti, racconti che cosa ti hanno detto e fai le tue domande. Uno specialista verificato legge tutto e ti risponde con un parere firmato."
                : "Non è ancora attivo: lo stiamo preparando con i primi specialisti. Una diagnosi che non ti convince, un intervento proposto, una cura su cui hai un dubbio? Potrai caricare i referti, raccontare che cosa ti hanno detto e fare le tue domande: uno specialista verificato ti risponderà con un parere firmato."}
            </p>
            <div className="sp-buy">
              {attivo && prices ? (
                <p className="sp-price">
                  <b>
                    <small>da</small>
                    {daLabel().replace(/^da\s/, "")}
                  </b>
                  <span>tutto compreso: onorario dello specialista e servizio</span>
                </p>
              ) : null}
              {richiedi ? (
                <Link href={RICHIEDI_HREF} className="tm-btn tm-btn-mint" data-track="cta-parere">
                  Chiedi il tuo secondo parere <ArrowRight aria-hidden className="tm-ic" />
                </Link>
              ) : (
                <a href="#avvisami" className="tm-btn tm-btn-mint" data-track="cta-avvisami">
                  Avvisami quando parte <ArrowRight aria-hidden className="tm-ic" />
                </a>
              )}
              {attivo && vetrina ? (
                <Link href={VETRINA_TRY["secondo-parere"].href} className="sp-try" data-track="cta-prova-parere">
                  {VETRINA_TRY["secondo-parere"].label}
                </Link>
              ) : null}
            </div>
            <ul className="sp-promise">
              <li>
                <Lock aria-hidden className="tm-ic" /> {attivo ? "Paghi dopo il sì dello specialista" : "Si pagherà dopo il sì dello specialista"}
              </li>
              <li>
                <Clock aria-hidden className="tm-ic" /> Entro {GIORNI_MAX} giorni lavorativi o rimborsato
              </li>
              <li>
                <BadgeCheck aria-hidden className="tm-ic" /> Specialisti verificati sull’Albo
              </li>
            </ul>
            <div className="sp-hero-links">
              <a href="#esempio">Leggi un parere di esempio</a>
              <a href="#specialisti">{attivo ? "Scegli lo specialista" : "Gli specialisti"}</a>
            </div>
            <p className="tm-fine">Non per le emergenze: in quel caso chiama il 112.</p>
          </div>
          <FoglioParere attivo={attivo} />
        </div>
      </section>

      {attivo && demo ? (
        <div className="ds-provabar" role="note" data-testid="sp-demo">
          <div className="tm-wrap">
            <FlaskConical aria-hidden className="tm-ic" />
            <p>
              <b>Versione dimostrativa.</b> Gli specialisti che vedi sono profili di esempio, con nomi inventati: richieste, pagamenti e pareri sono simulati e nessun addebito parte.{" "}
              <Link href={`${PARERE_BASE}/prova`} className="link font-semibold">
                Prova i tre ruoli
              </Link>
            </p>
          </div>
        </div>
      ) : null}

      <section className="sp-sec" aria-labelledby="sp-come">
        <div className="tm-wrap">
          <div className="sp-sec-h">
            <div>
              <p className="tm-kicker">Come funziona</p>
              <h2 id="sp-come">
                Sei passi, <em>e paghi solo al quinto.</em>
              </h2>
            </div>
            <p>Tutto per iscritto, dal telefono o dal computer, senza appuntamenti né videochiamate. Sai sempre a che punto è la tua richiesta.</p>
          </div>
          <Passi attivo={attivo} />
        </div>
      </section>

      <section className="sp-sec sp-sec-alt" aria-labelledby="sp-spec">
        <div className="tm-wrap">
          <div className="sp-sec-h">
            <div>
              <p className="tm-kicker">Le specialità</p>
              <h2 id="sp-spec">
                Cinque specialità, <em>per cominciare.</em>
              </h2>
            </div>
            <p>Le altre arrivano man mano che si iscrivono gli specialisti. Per ognuna trovi esempi di domande e i documenti che di solito servono.</p>
          </div>
          <SpecialitaGrid attivo={attivo} />
        </div>
      </section>

      <section id="specialisti" className="sp-sec" aria-labelledby="sp-chi">
        <div className="tm-wrap">
          <div className="sp-sec-h">
            <div>
              <p className="tm-kicker">Gli specialisti</p>
              <h2 id="sp-chi">
                Scegli tu, <em>o lascia scegliere a noi.</em>
              </h2>
            </div>
            <p>
              Ogni specialista ha il suo profilo, scritto da lui: curriculum, temi di cui si occupa, onorario e tempi. Se non sai a chi chiedere, scegli «Scegliete voi»: un medico del nostro gruppo ({nomiSmistamento}, a Brescia) legge la richiesta e la affida allo specialista giusto.
            </p>
          </div>
          {specialisti}
          {attivo ? (
            <p className="sp-more-line">
              <Link href={`${PARERE_BASE}/specialisti`} className="tm-btn tm-btn-line">
                Tutti gli specialisti <ArrowRight aria-hidden className="tm-ic" />
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      <section id="esempio" className="sp-sec sp-sec-alt" aria-labelledby="sp-es">
        <div className="tm-wrap">
          <div className="sp-sec-h">
            <div>
              <p className="tm-kicker">Che cosa ricevi</p>
              <h2 id="sp-es">
                Un parere in cinque parti, <em>firmato.</em>
              </h2>
            </div>
            <p>Sempre la stessa forma, con qualunque specialista: così sai dove trovare la risposta e che cosa portare al tuo medico. Lo scarichi in PDF quando vuoi.</p>
          </div>
          <LetteraParere />
        </div>
      </section>

      <section className="sp-sec" aria-labelledby="sp-prezzo">
        <div className="tm-wrap">
          <div className="sp-sec-h">
            <div>
              <p className="tm-kicker">Il prezzo</p>
              <h2 id="sp-prezzo">
                Due voci, <em>sempre in chiaro.</em>
              </h2>
            </div>
            <p>L’onorario va allo specialista, che lo decide e lo fattura. La quota di servizio è uguale per tutti. Il totale lo leggi prima di scegliere e prima di pagare.</p>
          </div>
          <PrezzoDueVoci prices={prices} attivo={attivo} confronto={confronto} />
        </div>
      </section>

      <section className="sp-sec sp-sec-alt" aria-labelledby="sp-fiducia">
        <div className="tm-wrap">
          <div className="sp-sec-h sp-sec-h-1">
            <div>
              <p className="tm-kicker">Perché fidarsi</p>
              <h2 id="sp-fiducia">
                Persone vere, <em>controllate prima.</em>
              </h2>
            </div>
          </div>
          <Fiducia />
        </div>
      </section>

      <section className="sp-sec" aria-labelledby="sp-qa">
        <div className="tm-wrap">
          <div className="sp-sec-h">
            <div>
              <p className="tm-kicker">Domande e risposte</p>
              <h2 id="sp-qa">
                Dubbi di altri, <em>risposte firmate.</em>
              </h2>
            </div>
            <p>Casi veri, pubblicati solo con il permesso della persona, riscritti perché nessuno sia riconoscibile e firmati dallo specialista che ha risposto.</p>
          </div>
          {domande}
          {attivo ? (
            <p className="sp-more-line">
              <Link href={`${PARERE_BASE}/domande-e-risposte`} className="tm-btn tm-btn-line">
                Tutte le domande e risposte <ArrowRight aria-hidden className="tm-ic" />
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      <section className="sp-sec sp-sec-alt" aria-labelledby="sp-faq">
        <div className="tm-wrap sp-faq-g">
          <div>
            <p className="tm-kicker">Domande frequenti</p>
            <h2 id="sp-faq">
              Prima di <em>chiedere.</em>
            </h2>
            <div className="mt-6">
              <RegolaNonPer />
            </div>
          </div>
          <FaqParere attivo={attivo} />
        </div>
      </section>

      {richiedi ? (
        <section className="sp-sec sp-final" aria-labelledby="sp-via">
          <div className="tm-wrap sp-final-g">
            <Route aria-hidden className="tm-ic" />
            <h2 id="sp-via">
              Prepara la richiesta: <em>ci vogliono dieci minuti.</em>
            </h2>
            <p className="tm-lead">Inviarla è gratis. Paghi solo se uno specialista la accetta.</p>
            <Link href={RICHIEDI_HREF} className="tm-btn tm-btn-ink" data-track="cta-parere-fondo">
              Chiedi il tuo secondo parere <ArrowRight aria-hidden className="tm-ic" />
            </Link>
          </div>
        </section>
      ) : (
        <section id="avvisami" className="sp-sec sp-final" aria-labelledby="sp-avvisami">
          <div className="tm-wrap sp-final-g">
            <h2 id="sp-avvisami">
              Ti avvisiamo <em>quando parte.</em>
            </h2>
            <p className="tm-lead">Una sola email, quando si può chiedere il primo parere. Niente pubblicità.</p>
            <WaitlistForm interest="secondo-parere" />
          </div>
        </section>
      )}

      {/* La pagina per gli specialisti esiste solo con i medici accesi (/per-i-medici è fra DOCTOR_PATHS). */}
      {mediciEnabled() ? (
        <section className="sp-sec sp-sec-tight" aria-label="Per gli specialisti">
          <div className="tm-wrap">
            <BandaMedici />
          </div>
        </section>
      ) : null}
    </div>
  );
}
