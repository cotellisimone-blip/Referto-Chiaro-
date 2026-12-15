import type { Metadata } from "next";
import Link from "next/link";
import { StepScene } from "@/components/wow/scenes";
import { FoglioMedico } from "@/components/wow/foglio";
import { ArrowRight, BellRing, Check, ChartLine, CircleCheck, CircleX, FolderHeart, Lock, Phone, ShieldCheck, Stethoscope, UsersRound } from "lucide-react";
import { BeforeAfter } from "@/components/offerta/before-after";
import { MEDICI_HREF, StatoDomicilio, PercorsoSezioni } from "@/components/sezioni/parts";
import { VideoComeFunziona } from "@/components/capisci/video-come-funziona";
import { TreLivelli } from "@/components/capisci/tre-livelli";
import { QUANDO_NON_ASPETTARE } from "@/domain/reporting/dopo-il-referto";
import "@/components/capisci/capisci.css";
import { PRICE_NOTE, VETRINA_TRY, coreService, firstPromoEnabled, firstRefertoCents, formatEuro, priceCents, publicPricesEnabled, serviceStart } from "@/domain/offerta";
import { FaqList } from "@/components/ui/faq-list";
import { FAQ } from "@/content/faq";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { TrackView } from "@/components/site/track";
import { readFlags } from "@/lib/feature-flags";
import { mediciEnabled, videoconsultoEnabled } from "@/lib/medici";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";
import { PageLd, capisciServiceLd } from "@/components/site/page-ld";
import { GuidaPersonaleView } from "@/components/report/guida-personale-view";
import { guidaEsempio } from "@/domain/reporting/guida-personale";

export const metadata: Metadata = {
  title: "Capisci il referto: in parole semplici",
  description: "Carichi il referto, controlli i valori letti e per ogni esame leggi una frase semplice: che cosa misura, dove sta il tuo numero e di quanto. Con le domande per il medico e lo spazio per i tuoi referti. Non è una diagnosi.",
  alternates: { canonical: "/lettura-referti" },
};

/**
 * Sezione 2 «Lettura referti» (15/11/2026 sera, Simone: lettura dei referti e medici separate). Il servizio a pagamento
 * del sito: apertura menta, la prova da toccare, i tre passi, che cosa ricevi, i limiti detti chiaro, e il ponte verso
 * la sezione 3 quando serve un medico.
 * 17/11/2026 (20 interventi, punto 1): è l'unica pagina del servizio. La vecchia /referti («Capisci il tuo referto»)
 * reindirizza qui e ha portato con sé che cosa include, le domande prima di cominciare, il conteggio delle visite e,
 * nel profilo vetrina, la lista d'attesa. «Carica un referto» porta al caricamento (punto 2), non a un'altra pagina.
 */
export default function LetturaRefertiPage() {
  const prices = publicPricesEnabled();
  const promo = firstPromoEnabled() && firstRefertoCents() < priceCents("capisci");
  const std = formatEuro(priceCents("capisci"));
  const first = formatEuro(firstRefertoCents());
  const capisci = coreService("capisci");
  const attivo = mediciEnabled();
  const vetrina = readFlags().vetrina;
  const start = serviceStart("capisci");
  return (
    <div className="tm ds">
      <PageLd path="/lettura-referti" meta={metadata} name="Capisci il referto" service={capisciServiceLd()} />
      <TrackView event="visita-capisci" />
      <section className="ds-ph ds-ph-2" aria-labelledby="lr-titolo">
        <div className="tm-wrap">
          <PercorsoSezioni current={3} />
        </div>
        <div className="tm-wrap ds-ph-g">
          <div>
            <p className="ds-sec-tag ds-sec-tag-2">
              <span>3</span> Capisci il referto
            </p>
            <h1 id="lr-titolo">
              Il tuo referto, <em>in parole semplici.</em>
            </h1>
            <p className="tm-lead">Per ogni esame, una frase che si capisce: che cosa misura, dove sta il tuo numero rispetto ai valori del laboratorio e di quanto. Poi le domande per il medico, e tutto resta nel tuo spazio.</p>
            <div className="ds-ph-buy">
              {prices ? (
                <p className="ds-price ds-price-ink">
                  <b>{promo ? first : std}</b>
                  <span>{promo ? `il primo referto (una volta per persona), poi ${std}` : "a referto, senza abbonamento"}</span>
                </p>
              ) : null}
              <Link href={start.href} className="tm-btn tm-btn-carica" data-track="cta-capisci">
                {vetrina ? start.label : "Carica un referto"} <ArrowRight aria-hidden className="tm-ic" />
              </Link>
            </div>
            {vetrina ? (
              // Profilo vetrina: il servizio non è aperto. L'azione porta alla lista d'attesa; accanto, la prova senza registrazione.
              <p className="tm-fine" data-testid="vetrina-avviso">
                Il servizio non è ancora aperto: lasciaci la tua email e ti avvisiamo quando parte.{" "}
                <Link href={VETRINA_TRY.capisci.href} className="tm-tlink">
                  {VETRINA_TRY.capisci.label}
                </Link>
              </p>
            ) : null}
            <ul className="cx-trust" aria-label="In breve">
              <li>
                <Check aria-hidden className="tm-ic" /> I numeri restano quelli del tuo foglio
              </li>
              <li>
                <Check aria-hidden className="tm-ic" /> Paghi solo dopo averli controllati
              </li>
              <li>
                <Check aria-hidden className="tm-ic" /> Di norma in pochi minuti
              </li>
            </ul>
            <p className="tm-fine">Non è una diagnosi e non sostituisce il tuo medico: ti aiuta a parlarci meglio.</p>
          </div>
          <div className="ds-ph-art cx-video-wrap" id="video">
            <VideoComeFunziona ctaHref={start.href} ctaLabel={vetrina ? start.label : "Carica il tuo referto"} />
          </div>
        </div>
      </section>

      <section className="ds-sec-light" aria-labelledby="lr-prova">
        <div className="tm-wrap">
          <div className="tm-sec-h">
            <div>
              <p className="tm-kicker">Prova adesso</p>
              <h2 id="lr-prova">
                Lo stesso referto, <em>da così a così.</em>
              </h2>
            </div>
            <p>Trascina il cursore con il dito: da una parte il referto com’è, dall’altra lo stesso referto in parole semplici.</p>
          </div>
          <BeforeAfter />
          <ol className="tm-how">
            <li>
              <StepScene n={1} />
              <span className="tm-n">1</span>
              <b>Carichi il referto</b>
              <span className="tm-d">Un PDF o una foto del foglio.</span>
            </li>
            <li>
              <StepScene n={2} />
              <span className="tm-n">2</span>
              <b>Controlli i valori letti</b>
              <span className="tm-d">Li confermi tu, uno per uno.</span>
            </li>
            <li>
              <StepScene n={3} />
              <span className="tm-n">3</span>
              <b>Paghi e leggi il report</b>
              <span className="tm-d">Di norma in pochi minuti.</span>
            </li>
            <li className="tm-how-cta">
              <Link href="/referti/esempio" className="tm-tlink">
                Apri l’esempio completo
              </Link>
            </li>
          </ol>
          {prices ? <p className="tm-note">{PRICE_NOTE}</p> : null}
        </div>
      </section>

      <section className="ds-sec-light ds-sec-alt" aria-labelledby="lr-livelli">
        <div className="tm-wrap">
          <div className="tm-sec-h">
            <div>
              <p className="tm-kicker">Come lo leggi</p>
              <h2 id="lr-livelli">
                Ogni esame, <em>in tre livelli.</em>
              </h2>
            </div>
            <p>Prima una frase con il tuo numero, poi che cosa misura, poi per chi vuole sapere di più. Tocca un valore e prova: è la stessa scheda del report.</p>
          </div>
          <TreLivelli />
        </div>
      </section>

      <section className="ds-sec-light" aria-labelledby="lr-dopo">
        <div className="tm-wrap">
          <div className="tm-sec-h">
            <div>
              <p className="tm-kicker">Dopo la lettura</p>
              <h2 id="lr-dopo">
                Non ti lasciamo <em>con un numero in mano.</em>
              </h2>
            </div>
            <p>Il report finisce con quello che serve per la visita: che cosa chiedere, che cosa portare, come prepararti alla prossima volta.</p>
          </div>
          <ul className="cx-dopo">
            <li>
              <b>Le domande per il medico</b>
              <span>Già scritte, con il nome dei tuoi esami. Più tre domande che aiutano ogni visita.</span>
            </li>
            <li>
              <b>Un foglio di una pagina</b>
              <span>I tuoi numeri, quelli fuori segnati, e le domande. Da stampare o da mostrare dal telefono.</span>
            </li>
            <li>
              <b>Il prossimo prelievo</b>
              <span>Digiuno sì o no e che cosa può cambiare il numero, per gli esami del tuo referto. Con il promemoria per la sera prima.</span>
            </li>
            <li>
              <b>Da ascoltare</b>
              <span>Un tocco e il telefono ti legge il riassunto ad alta voce. Comodo anche per un genitore.</span>
            </li>
          </ul>
          <div className="wow-sheet-wrap mt-14">
            <div>
              <p className="tm-kicker">Il foglio per la visita</p>
              <h3 className="wow-h3">
                Una pagina, <em>da portare al medico.</em>
              </h3>
              <p className="mt-3 text-[1.125rem] text-[var(--t-soft)]">I tuoi numeri, quelli fuori dai valori del laboratorio segnati, e le domande da fare.</p>
              <Link href="/referti/esempio" className="tm-tlink mt-4 inline-flex">
                Apri l’esempio completo
              </Link>
            </div>
            <FoglioMedico />
          </div>
        </div>
      </section>

      <section className="ds-sec-light ds-sec-alt" aria-labelledby="lr-diciamo">
        <div className="tm-wrap">
          <div className="tm-sec-h">
            <div>
              <p className="tm-kicker">Chiaro anche su questo</p>
              <h2 id="lr-diciamo">
                Che cosa ti diciamo, <em>e che cosa no.</em>
              </h2>
            </div>
            <p>Ti diciamo tutto quello che si può dire senza conoscerti. Il resto spetta al medico, ed è giusto così.</p>
          </div>
          <div className="cx-sino" data-testid="si-no">
            <div className="cx-si">
              <p className="cx-sino-t">
                <CircleCheck aria-hidden className="tm-ic" /> Te lo diciamo
              </p>
              <ul>
                <li>Che cosa misura ogni esame, in parole semplici</li>
                <li>Dove sta il tuo numero rispetto ai valori del laboratorio, e di quanto</li>
                <li>Che cosa vogliono dire unità di misura, sigle e asterischi</li>
                <li>Che cosa può cambiare un esame, in generale</li>
                <li>Come prepararti al prossimo prelievo</li>
                <li>Le domande da fare al medico</li>
              </ul>
            </div>
            <div className="cx-no">
              <p className="cx-sino-t">
                <CircleX aria-hidden className="tm-ic" /> Lo lasciamo al medico
              </p>
              <ul>
                <li>Che cosa significa un valore per te</li>
                <li>Se hai una malattia</li>
                <li>Che cosa prendere: farmaci, integratori, diete</li>
                <li>Se e quando ripetere un esame</li>
                <li>Se una cosa è urgente</li>
              </ul>
            </div>
          </div>
          <p className="cx-urgenza" data-testid="quando-non-aspettare-pagina">
            <Phone aria-hidden className="tm-ic" />
            <span>
              <b>{QUANDO_NON_ASPETTARE.titolo}.</b> {QUANDO_NON_ASPETTARE.testo}
            </span>
          </p>
        </div>
      </section>

      <section className="cx-spazio" aria-labelledby="lr-spazio">
        <div className="tm-wrap cx-spazio-g">
          <div>
            <p className="tm-kicker cx-kicker-mint">Il tuo spazio personale</p>
            <h2 id="lr-spazio">
              Ogni referto, <em>al suo posto.</em>
            </h2>
            <p className="cx-spazio-lead">Il report resta nel tuo spazio, protetto. Al referto successivo lo stesso esame si mette in fila con questo: vedi la sua storia, con i valori del laboratorio accanto.</p>
            <ul className="cx-spazio-l">
              <li>
                <ChartLine aria-hidden className="tm-ic" />
                <span>
                  <b>Nel tempo</b> Lo stesso esame, referto dopo referto, su un grafico.
                </span>
              </li>
              <li>
                <UsersRound aria-hidden className="tm-ic" />
                <span>
                  <b>Per chi segui</b> Anche i referti di un genitore, ognuno nella sua scheda.
                </span>
              </li>
              <li>
                <BellRing aria-hidden className="tm-ic" />
                <span>
                  <b>Promemoria</b> Quando il medico ti dice di ripetere un esame, segni la data.
                </span>
              </li>
              <li>
                <Lock aria-hidden className="tm-ic" />
                <span>
                  <b>Tuo e basta</b> Mai venduto. Lo cancelli quando vuoi, un referto o tutto.
                </span>
              </li>
            </ul>
            <div className="cx-spazio-cta">
              <Link href={start.href} className="tm-btn tm-btn-carica" data-track="cta-capisci-spazio">
                {vetrina ? start.label : "Carica il tuo primo referto"} <ArrowRight aria-hidden className="tm-ic" />
              </Link>
              <Link href="/famiglia" className="cx-link-mint">
                Come funziona lo spazio
              </Link>
            </div>
          </div>
          <div className="cx-spazio-art" aria-hidden>
            <div className="cx-mock">
              <div className="cx-mock-h">
                <FolderHeart className="tm-ic" /> I miei referti
                <span>Io · Mamma</span>
              </div>
              <p className="cx-mock-t">Colesterolo LDL, nel tempo</p>
              <div className="cx-mock-chart">
                <i className="cx-mock-band" />
                <em className="cx-mock-lim">115</em>
                {[
                  { x: 12, v: 148, d: "2023" },
                  { x: 37, v: 141, d: "2024" },
                  { x: 62, v: 139, d: "2025" },
                  { x: 87, v: 134, d: "oggi" },
                ].map((p, i) => (
                  <span key={p.d} className={i === 3 ? "is-now" : undefined} style={{ left: `${p.x}%`, top: `${88 - ((p.v - 100) / 60) * 78}%` }}>
                    <b>{p.v}</b>
                    <small>{p.d}</small>
                  </span>
                ))}
              </div>
              <ul className="cx-mock-docs">
                <li>
                  <b>Esami del sangue</b> <small>oggi · 4 valori</small>
                </li>
                <li>
                  <b>Tiroide</b> <small>marzo 2025 · 3 valori</small>
                </li>
              </ul>
              <span className="cx-esempio">Esempio · valori inventati</span>
            </div>
          </div>
        </div>
      </section>

      {/* 19/11/2026 (home «chiara e scura», passo 4): la guida personale, inclusa nel report. L'esempio passa dallo stesso calcolo. */}
      <section id="guida-personale" className="ds-sec-light scroll-mt-24" aria-labelledby="lr-guida">
        <div className="tm-wrap">
          <div className="tm-sec-h">
            <div>
              <p className="tm-kicker">Novità · Inclusa nel report</p>
              <h2 id="lr-guida">
                La tua guida personale, <em>costruita sui tuoi esami.</em>
              </h2>
            </div>
            <p>La tua guida personale, per preparare il tuo piano con il medico o il farmacista: le guide ai tuoi esami, alimentazione, movimento e intestino, la visita. Scelte dal nome dei tuoi esami, mai dal tuo numero. È nel report, senza costi in più.</p>
          </div>
          {/* Su telefono l'esempio si apre con un tocco: la pagina resta sotto le 9,5 schermate (tests/e2e/pagine-servizio.spec.ts).
              «Esempio con valori inventati» lo dicono la pillola della scheda e la nota dentro la scheda. */}
          <GuidaPersonaleView guida={guidaEsempio()} esempio apribile />
        </div>
      </section>

      <section className="ds-sec-light" aria-labelledby="lr-include">
        <div className="tm-wrap ds-incl">
          <div className="ds-incl-card">
            <h2 id="lr-include">Che cosa include</h2>
            <ul>
              {capisci.includes.map((t) => (
                <li key={t}>
                  <Check aria-hidden className="tm-ic" />
                  {t}
                </li>
              ))}
            </ul>
            <p role="note" className="tm-fine">
              <strong>Versione dimostrativa:</strong> provi tutto su documenti inventati, senza addebiti.{" "}
              <Link href="/stato-del-progetto" className="tm-tlink">
                Che cosa manca per il servizio reale
              </Link>
            </p>
          </div>
          <div className="ds-rule">
            <ShieldCheck aria-hidden className="tm-ic" />
            <div>
              <h2 id="lr-limiti">Che cosa non fa</h2>
              <ul>
                <li>Non fa diagnosi e non dice che cosa fare: il giudizio spetta al medico.</li>
                <li>La spiegazione la scrive un sistema automatico; i numeri restano quelli del tuo referto, confermati da te.</li>
                <li>Non è per le urgenze: se stai male adesso, chiama il 112.</li>
                <li>Non collega i tuoi numeri a prodotti, integratori o diete.</li>
                <li>Non legge immagini diagnostiche, referti istologici o genetici.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {vetrina ? (
        <section id="avvisami" className="ds-sec-light ds-sec-alt scroll-mt-24" aria-labelledby="lr-avvisami">
          <div className="tm-wrap max-w-2xl">
            <p className="tm-kicker">Lista d’attesa</p>
            <h2 id="lr-avvisami" className="wow-h3">
              Avvisami <em>quando parte.</em>
            </h2>
            <p className="mb-6 mt-3 text-[1.125rem] text-[var(--t-soft)]">Solo la tua email, per un interesse non vincolante. Non scrivere informazioni sulla tua salute.</p>
            <WaitlistForm interest="completo" />
          </div>
        </section>
      ) : null}

      <section id="domande" className="ds-sec-light ds-sec-alt" aria-labelledby="lr-domande">
        <div className="tm-wrap">
          <div className="tm-sec-h">
            <div>
              <p className="tm-kicker">Prima di cominciare</p>
              <h2 id="lr-domande">
                Le domande <em>da farsi prima.</em>
              </h2>
            </div>
            <p>
              <Link href="/domande-frequenti" className="tm-tlink">
                Tutte le domande frequenti
              </Link>
            </p>
          </div>
          <FaqList items={FAQ.filter((f) => f.topic === "servizio" || f.topic === "dati").slice(0, 3)} />
        </div>
      </section>

      <section className="ds-bridge" aria-labelledby="lr-ponte">
        <div className="tm-wrap">
          <Link href={MEDICI_HREF} className="ds-bridge-a">
            <span className="ds-door-ic" aria-hidden>
              <Stethoscope className="tm-ic" />
            </span>
            <span>
              <span className="ds-sec-tag ds-sec-tag-3">
                <span>4</span> Un medico <StatoDomicilio attivo={attivo} dark />
              </span>
              <span id="lr-ponte" className="ds-bridge-t">
                {videoconsultoEnabled() ? "Dopo il referto, se serve: un medico in video o per un secondo parere." : "Dopo il referto, se serve: il secondo parere scritto di un medico."}
              </span>
            </span>
            <ArrowRight aria-hidden className="tm-ic ds-bridge-go" />
          </Link>
        </div>
      </section>
    </div>
  );
}
