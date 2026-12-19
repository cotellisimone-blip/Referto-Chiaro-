import type { CSSProperties } from "react";
import Link from "next/link";
import { ILLUSTRATIVE_PHOTOS, SHOW_ILLUSTRATIVE_PHOTOS } from "@/content/media";
import { Photo } from "@/components/ui/photo";
import { TrackView } from "@/components/site/track";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { PARERE_HREF, domicilioEnabled, mediciEnabled, secondoParereEnabled, videoconsultoEnabled } from "@/lib/medici";
import { PRICE_NOTE, firstPromoEnabled, firstRefertoCents, formatEuro, priceCents, publicPricesEnabled, serviceStart } from "@/domain/offerta";
import { PRESTAZIONI, prestazionePrice } from "@/domain/prestazioni/listino";
import { HomeSimboli, Ic } from "./simboli";
import { HomeMoto } from "./moto";
import { readTitolare } from "@/domain/titolare";
import { readFlags } from "@/lib/feature-flags";
import { ScaffaleStrip } from "@/components/scaffale/scaffale-strip";
import "./home-b.css";
import { AbHome } from "./ab-home";
import { TemaDelMese } from "./tema-mese";
import { ArrowRight } from "lucide-react";
import { TesseraPersonale } from "./tessere-personali";
import { MiniAndamento } from "./mini-andamento";
import { GenitoreSimboli } from "@/components/genitore/simboli";

/** Indirizzi delle pagine a cui portano le tessere. */
export const HOME_B_LINKS = {
  fattiConoscere: "/punto-di-partenza",
  esamiDiBase: "/prevenzione/esami-di-base",
  guidaPersonale: "/lettura-referti#guida-personale",
  integratori: "/integratori",
  intestino: "/prevenzione/intestino-e-microbiota",
  alimentazione: "/prevenzione/alimentazione",
  screening: "/prevenzione/screening",
  vicino: "/vicino-a-te",
  genitore: "/famiglia/segui-un-genitore",
  // 27/11/2026 (fase 1): la tessera «Nel tempo · Gratis» porta allo spazio personale, non alla pagina con il piano Famiglia.
  neltempo: "/area-personale/nel-tempo",
  scaffale: "/market",
  spazio: "/accedi",
  sonno: "/prenditi-cura-di-te/sonno",
  curaDiTe: "/prenditi-cura-di-te",
  movimento: "/prenditi-cura-di-te/movimento",
  stress: "/prenditi-cura-di-te/stress",
} as const;

/** 5/12/2026 («60 miglioramenti» 1.1): «Che cosa vuoi migliorare?», un tocco e sei nel punto giusto della pagina giusta. */
const VUOI = [
  { label: "Dormire meglio", href: "/prenditi-cura-di-te/sonno" },
  { label: "La pancia", href: "/prevenzione/intestino-e-microbiota#fibre" },
  { label: "Il peso", href: "/prevenzione/alimentazione#girovita" },
  { label: "Mangiare meglio", href: "/prevenzione/alimentazione#piatto" },
  { label: "Muovermi di più", href: "/prenditi-cura-di-te/movimento/autovalutazione-da-dove-parti" },
  { label: "Lo stress", href: "/prenditi-cura-di-te/stress#respiro" },
  { label: "Capire un integratore", href: "/integratori#cerca" },
];

const v = (o: Record<string, string>) => o as CSSProperties;

/*
 * La home «chiara e scura» (19/11/2026, approvata da Simone: «Sì a questa home»). Una sola pagina, due luci: nasce
 * chiara per tutti e diventa scura con il pulsante della testata, accanto alla lente. Struttura e testi sono quelli
 * delle immagini consegnate il 19/11 (anteprima https://claude.ai/artifact/8YarZdXRaVTkHZE4KSz3yK), con queste
 * differenze volute, dette a Simone:
 * - nessuna scritta sotto i 14 px (la regola del terzo giro, punto 9): etichette e assaggi sono un po' più grandi;
 * - la domanda «Fatti conoscere» elenca le domande vere del Punto di Partenza e dura «3–5 minuti», come la pagina;
 * - la guida personale è «costruita sui tuoi esami»: le risposte del Punto di Partenza non vengono salvate;
 * - lo Scaffale sta in fondo al passo 5 (22/11/2026): prodotti veri ma di ESEMPIO, scritto in chiaro, finché non ci
 *   sono affiliazioni (src/content/scaffale.ts); al suo posto, in «Sempre con te», la tessera «Il tuo spazio».
 * I colori delle due luci sono in home-b.css; la luce la decide `data-theme` su <html> (src/lib/prefs-init.ts).
 */
export function HomeB() {
  const titolare = readTitolare();
  const attivo = mediciEnabled();
  const parere = secondoParereEnabled();
  // 3/12/2026 (Simone): niente medico in video; il passo 4 propone il secondo parere scritto.
  const video = videoconsultoEnabled();
  const prices = publicPricesEnabled();
  const promo = firstPromoEnabled() && firstRefertoCents() < priceCents("capisci");
  const entry = formatEuro(promo ? firstRefertoCents() : priceCents("capisci"));
  const carica = serviceStart("capisci");

  return (
    <div className={`hb-home${attivo ? " hb-attivi" : " hb-arrivo"}`} data-medici={attivo ? "attivi" : "arrivo"}>
      <TrackView event="visita-home" />
      <HomeSimboli />
      <GenitoreSimboli />
      <HomeMoto />

      {/* 1 · Prima schermata: il titolo, il percorso in cinque passi (come il menu, 22/11/2026), il medico */}
      <section className="hb-hero" aria-labelledby="hb-titolo">
        <div className="hb-wrap hb-hero-g">
          <div className="hb-hero-t">
            <p className="hb-kicker">Gratis per cominciare</p>
            {/* 5/12/2026 (punto 20): prova A/B del titolo. Senza script si vede A; il B solo con data-ab="b" su <html>. */}
            <h1 id="hb-titolo">
              <span className="ab-a">
                La tua salute, <em>tutta in una pagina.</em>
              </span>
              <span className="ab-b">
                I tuoi esami, <em>finalmente chiari.</em>
              </span>
            </h1>
            <AbHome />
            {/* 22/11/2026 (analisi di chiarezza, punti 9 e 12, sì di Simone): la frase dice che cosa fa il sito, passo per passo. */}
            <p className="hb-lead">Cinque passi per capire la tua salute e prendertene cura: poche domande su di te, gli esami da conoscere, il referto spiegato, un medico se serve. E ogni giorno sonno, alimentazione e intestino.</p>
          </div>
          <div className="hb-hero-r">
            <nav className="hb-filo hb-filo5" aria-label="Il percorso, in cinque passi">
              <p className="hb-filo-h">Il percorso, in cinque passi</p>
              <div className="hb-filo-r">
                <svg className="hb-via" viewBox="0 0 400 52" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <defs>
                    <linearGradient id="hb-g-via" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="360" y2="0">
                      <stop offset="0" />
                      <stop offset=".5" />
                      <stop offset="1" />
                    </linearGradient>
                  </defs>
                  <path className="hb-via-l" d="M40 26C67 4 93 4 120 26S173 48 200 26S253 4 280 26S333 48 360 26" />
                  <path className="hb-via-p" pathLength={100} d="M40 26C67 4 93 4 120 26S173 48 200 26S253 4 280 26S333 48 360 26" />
                </svg>
                <ol>
                  {(
                    [
                      // 22/11/2026: gli stessi nomi brevi della testata e della barra dei passi (Inizia, Esami, Referti, Medico, Cura di te).
                      ["k-pr", "pr", "1", "Inizia", "3–5 minuti, gratis", "#passo-1"],
                      ["k-es", "es", "2", "Esami", "Quali conoscere", "#passo-2"],
                      ["k-re", "re", "3", "Referti", "In parole semplici", "#passo-3"],
                      ["k-me", "me", "4", "Medico", video ? "In video" : "Per iscritto", "#medico"],
                      ["k-gu", "so", "5", "Cura di te", "Sonno, cibo, intestino", "#esplora"],
                    ] as const
                  ).map(([k, ic, n, b, s, href]) => (
                    <li key={n} className={`hb-${k}`}>
                      <a href={href}>
                        <span className="hb-st">
                          <Ic id={ic} />
                        </span>
                        <i>{n}</i>
                        <b>{b}</b>
                        <small>{s}</small>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
            {/* 22/11/2026 (analisi di chiarezza, punti 10 e 11): sul telefono la prima cosa da toccare è gratuita, e una riga dice
                che cosa è gratis e che cosa si paga. Prima il primo pulsante era il medico a pagamento. */}
            <Link className="hb-btn hb-start" href={HOME_B_LINKS.fattiConoscere} data-track="home-inizia-hero">
              Inizia da te, gratis <Ic id="go" className="hb-ic" />
            </Link>
            <p className="hb-free" data-testid="home-gratis-paghi">
              <b>Gratis:</b> i passi 1, 2 e 5 e il tuo spazio.{" "}
              {prices ? (
                <>
                  <b>Paghi solo</b> il referto spiegato ({promo ? `il primo ${entry}, poi ${formatEuro(priceCents("capisci"))}` : entry}){attivo ? (video ? ` e il medico (${prestazionePrice("video")})` : parere ? ` e il secondo parere (${prestazionePrice("parere")})` : "") : ""}.
                </>
              ) : (
                <>
                  <b>Paghi solo</b> il referto spiegato{attivo ? " e il medico" : ""}.
                </>
              )}
            </p>
            <a className="hb-docq hb-k-me" href="#medico" data-track="home-medico">
              <span className="hb-wi">
                <Ic id="me" />
              </span>
              <span>
                <b>{video ? "Un medico in video, o un secondo parere" : "Un secondo parere, da uno specialista"}</b>
                <small>
                  <i className="hb-lamp" />
                  {!attivo ? "In arrivo · lascia la tua email" : video ? (prices ? `Da ${prestazionePrice("video")} · scegli giorno e ora` : "Scegli giorno e ora") : prices && parere ? `${prestazionePrice("parere").replace(/^da/, "Da")} · specialisti verificati` : "Specialisti verificati"}
                </small>
              </span>
              <Ic id="go" className="hb-ic hb-go" />
            </a>
            {/* 13/12/2026 (Simone): «Segui un genitore» si vede già dalla prima schermata. */}
            <Link className="hb-docq hb-docq-ge hb-k-ge" href={HOME_B_LINKS.genitore} data-track="home-genitore-hero" data-testid="home-genitore-hero">
              <span className="hb-wi">
                <Ic id="ge-genitore" />
              </span>
              <span>
                <b>Segui un genitore</b>
                <small>Medicine, pronto soccorso, diritti · gratis</small>
              </span>
              <Ic id="go" className="hb-ic hb-go" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2 · Il percorso: i passi 1–3; la guida personale arriva con il referto (passo 3) */}
      <section className="hb-sec" aria-labelledby="hb-percorso-t">
        <div className="hb-wrap">
          {/* 19/12/2026 (accessibilità): un titolo per chi usa il lettore di schermo, così le tessere (h3) non saltano un livello. */}
          <h2 id="hb-percorso-t" className="sr-only">
            Il percorso, passo per passo
          </h2>
          <div className="hb-grid hb-g-path">
            <div className="hb-cell hb-c1" id="passo-1">
              <Link className="hb-tile hb-t-wide hb-k-pr" href={HOME_B_LINKS.fattiConoscere} data-track="home-passo-1">
                <span className="hb-num" aria-hidden="true">
                  1
                </span>
                <span className="hb-t-a">
                  <span className="hb-tile-top">
                    <span className="hb-wi">
                      <Ic id="pr" />
                    </span>
                    <span className="hb-kicker">Comincia da qui</span>
                  </span>
                  <h3>Inizia da te</h3>
                  <p>Poche domande: quanti anni hai, quali esami hai già fatto, se hai condizioni già seguite da un medico. Ricevi la tua mappa.</p>
                </span>
                <span className="hb-answers" aria-hidden="true">
                  <i>50–64 anni</i>
                  <i>Esami del sangue recenti</i>
                  <i>Non fumo</i>
                  <i>Attività fisica: ogni tanto</i>
                </span>
                <span className="hb-t-end">
                  <span className="hb-btn">
                    Inizia, gratis <Ic id="go" className="hb-ic" />
                  </span>
                  <span className="hb-chips">
                    <span className="hb-chip">3–5 minuti</span>
                    <span className="hb-chip">Senza registrarti</span>
                  </span>
                </span>
              </Link>
              <span className="hb-conn hb-d-down hb-wd-right" style={v({ "--cx": "25%" })} aria-hidden="true">
                <Ic id="go" />
              </span>
            </div>
            <div className="hb-cell hb-c2" id="passo-2">
              <Link className="hb-tile hb-k-es" href={HOME_B_LINKS.esamiDiBase} data-track="home-passo-2">
                <span className="hb-num" aria-hidden="true">
                  2
                </span>
                <span className="hb-wi">
                  <Ic id="es" />
                </span>
                <h3>Gli esami per te</h3>
                <p>Quelli di base e gli screening per la tua età.</p>
                <span className="hb-mini hb-m-list" aria-hidden="true">
                  <i>Emocromo</i>
                  <i>Glicemia</i>
                  <i>Colesterolo</i>
                  <i>Esame urine</i>
                  <i className="hb-w">Creatinina</i>
                  <i className="hb-w">Transaminasi</i>
                </span>
                <span className="hb-chips">
                  <span className="hb-chip hb-hot">Elenco gratis</span>
                </span>
              </Link>
              <span className="hb-conn hb-d-right hb-wd-right" aria-hidden="true">
                <Ic id="go" />
              </span>
            </div>
            <div className="hb-cell hb-c3" id="passo-3">
              <Link className="hb-tile hb-k-re" href={carica.href} data-track="home-passo-3">
                <span className="hb-num" aria-hidden="true">
                  3
                </span>
                <span className="hb-wi">
                  <Ic id="re" />
                </span>
                <h3>Capisci il referto</h3>
                <p>Lo capisci in parole semplici.</p>
                <span className="hb-mini hb-m-doc" aria-hidden="true">
                  <span className="hb-val">
                    <b>TSH</b>
                    <span>2,1 mUI/L</span>
                  </span>
                  <span className="hb-say">È l’ormone che regola la tiroide.</span>
                  <span className="hb-val hb-w">
                    <b>Glicemia</b>
                    <span>92 mg/dL</span>
                  </span>
                  <span className="hb-say hb-w">È lo zucchero nel sangue, a digiuno.</span>
                </span>
                <span className="hb-chips">
                  <span className="hb-chip">{carica.waitlist ? "In arrivo" : prices ? (promo ? `Primo ${entry} · poi ${formatEuro(priceCents("capisci"))}` : entry) : "Senza abbonamento"}</span>
                </span>
              </Link>
              <span className="hb-conn hb-d-down" aria-hidden="true">
                <Ic id="go" />
              </span>
            </div>
            <div className="hb-cell hb-c4" id="passo-4">
              <Link className="hb-tile hb-t-wide hb-k-gu" href={HOME_B_LINKS.guidaPersonale} data-track="home-passo-4">
                <span className="hb-num hb-num-plus" aria-hidden="true">
                  3+
                </span>
                <span className="hb-t-a">
                  <span className="hb-tile-top">
                    <span className="hb-wi">
                      <Ic id="gu" />
                    </span>
                    <span className="hb-kicker">Inclusa nel passo 3</span>
                  </span>
                  <h3>Ricevi la tua guida personale</h3>
                  <p>Una guida completa, costruita sui tuoi esami. Per preparare il tuo piano insieme al medico o al farmacista.</p>
                  <span className="hb-chips">
                    <span className="hb-chip">Inclusa nel report</span>
                  </span>
                </span>
                <span className="hb-gp">
                  <span className="hb-gp-h">
                    <span>La tua guida</span>
                    <span className="hb-chip">Esempio</span>
                  </span>
                  <span className="hb-gp-r hb-k-mi">
                    <span className="hb-wi">
                      <Ic id="mi" />
                    </span>
                    <span>
                      <b>Intestino e microbiota</b>
                      <small>Equilibrio intestinale: fibre, fermentati, probiotici</small>
                    </span>
                  </span>
                  <span className="hb-gp-r hb-k-al">
                    <span className="hb-wi">
                      <Ic id="al" />
                    </span>
                    <span>
                      <b>Alimentazione, peso e forma</b>
                      <small>Colesterolo LDL sopra l’intervallo: che cosa dice la ricerca</small>
                    </span>
                  </span>
                  {/* 27/11/2026 (fase 1): gli integratori dopo alimentazione e intestino, come nel report vero. */}
                  <span className="hb-gp-r hb-k-in">
                    <span className="hb-wi">
                      <Ic id="in" />
                    </span>
                    <span>
                      <b>Integratori</b>
                      <small>Ferritina sotto l’intervallo: prima la causa, con il medico</small>
                    </span>
                  </span>
                  <span className="hb-gp-r hb-k-sc">
                    <span className="hb-wi">
                      <Ic id="so" />
                    </span>
                    <span>
                      <b>Sonno</b>
                      <small>Ti svegli stanco: il percorso di due settimane e il diario</small>
                    </span>
                  </span>
                </span>
              </Link>
            </div>
          </div>
          <p className="hb-foot-note">
            <span>* In molti laboratori privati gli esami di base si fanno a pagamento anche senza ricetta. Con la ricetta del tuo medico, molti sono a carico del servizio sanitario.</span>
          </p>
          {/* Il prezzo intero accanto al «Da» della tessera 3: il primo referto e i successivi, con la nota del listino. */}
          {prices ? (
            <p className="hb-foot-note">
              <span>
                Capisci il referto: {promo ? `il primo referto ${entry} (una volta per persona), poi ${formatEuro(priceCents("capisci"))}` : `${entry} a referto`}. {PRICE_NOTE}
              </span>
            </p>
          ) : null}
        </div>
      </section>

      {/* 3 · Passo 4, il medico: in video o un secondo parere (22/11/2026: la visita a domicilio è tolta dalla home). Acceso con
          i medici di Brescia, oppure «In arrivo» con la lista d'attesa. */}
      <section className="hb-doc" id="medico" aria-labelledby="hb-medico-titolo">
        <div className="hb-wrap">
          <div className="hb-doc-p hb-k-me">
            <div className="hb-doc-head">
              <p className="hb-kicker">
                <span className="hb-chip hb-doc-state">{attivo ? (domicilioEnabled() ? "Medici a Brescia" : video ? "In video da tutta Italia" : "Per iscritto, da tutta Italia") : "In arrivo"}</span>
                <span>Passo 4 · {video ? "Un medico" : "Un secondo parere"}</span>
              </p>
              <h2 id="hb-medico-titolo">
                {video ? (
                  <>
                    Un medico in video. <em>O un secondo parere.</em>
                  </>
                ) : (
                  <>
                    Un altro specialista. <em>Per iscritto.</em>
                  </>
                )}
              </h2>
              <p className="hb-lead">
                {video
                  ? "Quando vuoi parlarne con una persona. Il medico ha già davanti i tuoi esami e la tua guida."
                  : "Una diagnosi che non ti convince, un intervento proposto, una cura su cui hai un dubbio. Scegli uno specialista verificato: legge i tuoi documenti e risponde alle tue domande con un parere firmato."}
              </p>
            </div>
            <div className={`hb-doc-opts${video ? "" : " hb-doc-opts-1"}`}>
              {video ? (
              <div className="hb-doc-o">
                <figure>
                  {SHOW_ILLUSTRATIVE_PHOTOS ? (
                    <>
                      <Photo photo={ILLUSTRATIVE_PHOTOS.ritratto} sizes="(min-width: 900px) 300px, 50vw" style={{ objectPosition: "50% 42%" }} />
                      <figcaption>Immagine illustrativa</figcaption>
                    </>
                  ) : null}
                </figure>
                <div className="hb-in">
                  <span className="hb-wi">
                    <Ic id="video" />
                  </span>
                  <h3>In video</h3>
                  <p>Parli con il medico dal telefono, da dove sei.</p>
                  {attivo ? (
                    <>
                      {prices ? <span className="hb-price">{prestazionePrice("video")}</span> : null}
                      <Link className="hb-btn" href={PRESTAZIONI.video.startHref} data-track="home-prenota-video">
                        Prenota<span className="sr-only"> il videoconsulto</span>
                      </Link>
                    </>
                  ) : null}
                </div>
              </div>
              ) : null}
              <div className="hb-doc-o">
                <figure>
                  {SHOW_ILLUSTRATIVE_PHOTOS ? (
                    <>
                      <Photo photo={ILLUSTRATIVE_PHOTOS.hero} sizes="(min-width: 900px) 300px, 50vw" style={{ objectPosition: "38% 30%" }} />
                      <figcaption>Immagine illustrativa</figcaption>
                    </>
                  ) : null}
                </figure>
                <div className="hb-in">
                  <span className="hb-wi">
                    <Ic id="pa" />
                  </span>
                  <h3>Secondo parere</h3>
                  <p>{parere ? "Cardiologia, endocrinologia, oncologia, ortopedia, gastroenterologia. Paghi solo dopo il sì dello specialista." : "Uno specialista rilegge i tuoi esami e ti scrive. In arrivo: stiamo scegliendo gli specialisti."}</p>
                  {attivo ? (
                    <>
                      {prices && parere ? <span className="hb-price">{prestazionePrice("parere")}</span> : !parere ? <span className="hb-price hb-price-soon">In arrivo</span> : null}
                      {parere ? (
                        <Link className="hb-btn" href={PARERE_HREF} data-track="home-richiedi-parere">
                          Scopri<span className="sr-only"> il secondo parere</span>
                        </Link>
                      ) : (
                        <Link className="hb-btn" href={PARERE_HREF} data-track="home-avvisami-parere">
                          Avvisami<span className="sr-only"> quando parte il secondo parere</span>
                        </Link>
                      )}
                    </>
                  ) : null}
                </div>
              </div>
            </div>
            <div className="hb-doc-how">
              <p className="hb-doc-how-h">{attivo ? "Come funziona" : "Come funzionerà"}</p>
              <ol className="hb-doc-steps">
                {video ? (
                  <>
                    <li>Scegli giorno e ora</li>
                    <li>Il medico legge prima i tuoi esami</li>
                    <li>Ricevi un riepilogo scritto</li>
                  </>
                ) : (
                  <>
                    <li>Racconti il caso, carichi i documenti, fai le tue domande</li>
                    <li>Lo specialista accetta e ti dice entro quando: solo allora paghi</li>
                    <li>Ricevi il parere firmato: ti avvisiamo per email</li>
                  </>
                )}
              </ol>
            </div>
            {attivo ? (
              <p className="hb-doc-chi">
                <Link href={video ? "/secondo-parere#specialisti" : "/secondo-parere/specialisti"}>{video ? "Chi sono i medici" : "Gli specialisti, con nome, curriculum e prezzo"}</Link>
              </p>
            ) : (
              <div className="hb-doc-wait" id="avvisami">
                <p>
                  <b>Stiamo scegliendo i medici.</b> Lascia la tua email: ti scriviamo quando parte.
                </p>
                <WaitlistForm interest={video ? "visite" : "secondo-parere"} compact />
              </div>
            )}
            <p className="hb-doc-112">
              Per esigenze non urgenti. Per un’emergenza chiama il 112. Di notte e nei festivi c’è anche la guardia medica pubblica, gratuita: il 116117 in Lombardia e in molte regioni, altrove il numero della tua ASL.
            </p>
          </div>
        </div>
      </section>

      {/* 4 · Passo 5, «Prenditi cura di te». 5/12/2026 («60 miglioramenti», sezione 1): domanda «Che cosa vuoi migliorare?»,
          sei mondi (anche Movimento e Stress), un pulsante «Inizia» e due collegamenti di testo per tessera, il dato personale
          per chi è entrato. Ogni tessera resta tutta toccabile: il titolo è un collegamento che la copre (hb-tile-x). */}
      <section className="hb-sec" id="esplora" aria-labelledby="hb-esplora-titolo">
        <div className="hb-wrap">
          <div className="hb-sec-h">
            <p className="hb-kicker">Passo 5 · Prenditi cura di te</p>
            <h2 id="hb-esplora-titolo">
              Quello che puoi migliorare <em>da oggi, gratis.</em>
            </h2>
          </div>
          <nav className="hb-vuoi" aria-labelledby="hb-vuoi-t" data-testid="home-che-cosa-vuoi">
            <p id="hb-vuoi-t">Che cosa vuoi migliorare?</p>
            <ul>
              {VUOI.map((x) => (
                <li key={x.href}>
                  <Link href={x.href}>{x.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hb-grid hb-g-mondi">
            <div className="hb-tile hb-tile-x hb-k-in">
              <Ic id="in" className="hb-art" />
              <span className="hb-wi">
                <Ic id="in" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.integratori} className="hb-tile-a">
                  Integratori
                </Link>
              </h3>
              <p>Capire prima di prendere: che cosa dice l’Unione europea e quanto ne prendi in tutto</p>
              <span className="hb-mini hb-w-prove" aria-hidden="true">
                <span className="hb-pv" style={v({ "--w": "92%" })}>
                  <b>Prove solide</b>
                </span>
                <span className="hb-pv" style={v({ "--w": "62%" })}>
                  <b>Prove iniziali</b>
                </span>
                <span className="hb-pv" style={v({ "--w": "34%" })}>
                  <b>Da chiarire</b>
                </span>
              </span>
              <ul className="hb-tl" aria-label="Da leggere">
                <li>
                  <Link href="/integratori/vitamina-d">Vitamina D: a chi serve</Link>
                </li>
                <li>
                  <Link href="/integratori#sommali">Sommali: quanta vitamina D prendi</Link>
                </li>
              </ul>
              <Link href="/integratori#cerca" className="hb-inizia">
                Cerca ciò che prendi <ArrowRight aria-hidden />
              </Link>
            </div>
            <div className="hb-tile hb-tile-x hb-k-mi">
              <Ic id="mi" className="hb-art" />
              <span className="hb-wi">
                <Ic id="mi" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.intestino} className="hb-tile-a">
                  Intestino e microbiota
                </Link>
              </h3>
              <p>Equilibrio intestinale: fibre, fermentati, probiotici</p>
              <span className="hb-mini hb-w-svg hb-w-flora" aria-hidden="true">
                <svg viewBox="0 0 240 62" preserveAspectRatio="xMidYMid slice" focusable="false">
                  <circle className="hb-a hb-fl" cx="70" cy="30" r="13" />
                  <circle className="hb-b" cx="93" cy="16" r="8" />
                  <rect className="hb-b hb-fl2" x="100" y="33" width="34" height="13" rx="6.5" transform="rotate(-16 117 39.5)" />
                  <circle className="hb-a" cx="146" cy="19" r="6.5" />
                  <circle className="hb-a" cx="157" cy="25.5" r="5" />
                  <circle className="hb-a" cx="166" cy="31.5" r="3.8" />
                  <circle className="hb-a" cx="172.5" cy="37" r="2.8" />
                  <circle className="hb-c" cx="180" cy="15" r="7" />
                  <rect className="hb-c hb-fl" x="48" y="46" width="24" height="10" rx="5" transform="rotate(12 60 51)" />
                  <circle className="hb-d" cx="52" cy="13" r="3.5" />
                  <circle className="hb-d" cx="121" cy="13" r="2.6" />
                  <circle className="hb-d" cx="150" cy="49" r="3.2" />
                  <circle className="hb-d" cx="188" cy="50" r="2.4" />
                  <circle className="hb-d" cx="97" cy="54" r="2.4" />
                  <circle className="hb-b" cx="22" cy="24" r="9" />
                  <circle className="hb-c" cx="31" cy="48" r="5" />
                  <circle className="hb-d" cx="8" cy="46" r="3" />
                  <rect className="hb-b" x="200" y="34" width="28" height="11" rx="5.5" transform="rotate(-24 214 39.5)" />
                  <circle className="hb-a" cx="219" cy="14" r="6" />
                  <circle className="hb-d" cx="234" cy="52" r="3" />
                </svg>
              </span>
              <ul className="hb-tl" aria-label="Da leggere">
                <li>
                  <Link href="/prevenzione/intestino-e-microbiota#fibre">Quante fibre al giorno</Link>
                </li>
                <li>
                  <Link href="/prevenzione/intestino-e-microbiota#segnali">Quando andare dal medico</Link>
                </li>
              </ul>
              <Link href="/diari/intestino" className="hb-inizia">
                Il diario della pancia <ArrowRight aria-hidden />
              </Link>
            </div>
            <div className="hb-tile hb-tile-x hb-k-al">
              <Ic id="al" className="hb-art" />
              <span className="hb-wi">
                <Ic id="al" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.alimentazione} className="hb-tile-a">
                  {/* Trattino morbido: nella colonna stretta del telefono la parola va a capo come «Alimenta-zione». */}
                  {"Alimenta\u00ADzione, peso e forma"}
                </Link>
              </h3>
              <p>Diete, proteine e aminoacidi, recupero</p>
              <span className="hb-mini hb-w-piatto" aria-hidden="true">
                <svg viewBox="0 0 42 42" focusable="false">
                  <circle cx="21" cy="21" r="15.9155" strokeDasharray="47 53" />
                  <circle className="hb-p2" cx="21" cy="21" r="15.9155" strokeDasharray="22 78" strokeDashoffset="-50" />
                  <circle className="hb-p3" cx="21" cy="21" r="15.9155" strokeDasharray="22 78" strokeDashoffset="-75" />
                </svg>
                <span className="hb-lg">
                  <i>Verdure</i>
                  <i style={v({ "--o": ".58" })}>Cereali</i>
                  <i style={v({ "--o": ".3" })}>Proteine</i>
                </span>
              </span>
              <TesseraPersonale tipo="peso" />
              <ul className="hb-tl" aria-label="Da leggere">
                <li>
                  <Link href="/prevenzione/alimentazione#calcola-proteine">Quante proteine ti servono</Link>
                </li>
                <li>
                  <Link href="/prevenzione/alimentazione#girovita">Girovita e BMI</Link>
                </li>
              </ul>
              <Link href="/prevenzione/alimentazione#calcola-proteine" className="hb-inizia">
                Calcola le proteine <ArrowRight aria-hidden />
              </Link>
            </div>
            <div className="hb-tile hb-tile-x hb-k-sc">
              <Ic id="so" className="hb-art" />
              <span className="hb-wi">
                <Ic id="so" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.sonno} className="hb-tile-a">
                  Sonno
                </Link>
              </h3>
              <p>Addormentarsi, risvegli, russare: un percorso di due settimane</p>
              <span className="hb-mini hb-w-eta hb-w-sonno" aria-hidden="true">
                <span className="hb-et-c">
                  <span>Efficienza del sonno</span>
                  <b>84%</b>
                </span>
                <span className="hb-notti">
                  {[62, 70, 58, 80, 76, 84, 88].map((h, i) => (
                    <i key={i} className={h > 75 ? "hb-on" : undefined} style={v({ "--h": `${h}%` })} />
                  ))}
                </span>
              </span>
              <TesseraPersonale tipo="sonno" />
              <ul className="hb-tl" aria-label="Da leggere">
                <li>
                  <Link href="/prenditi-cura-di-te/sonno#ore">Quante ore per la tua età</Link>
                </li>
                <li>
                  <Link href="/prenditi-cura-di-te/sonno/russo-e-sono-stanco">Russare: quando parlarne</Link>
                </li>
              </ul>
              <Link href="/prenditi-cura-di-te/sonno/percorso-due-settimane" className="hb-inizia">
                Inizia: 2 settimane <ArrowRight aria-hidden />
              </Link>
            </div>
            <div className="hb-tile hb-tile-x hb-k-mo">
              <Ic id="mo" className="hb-art" />
              <span className="hb-wi">
                <Ic id="mo" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.movimento} className="hb-tile-a">
                  Movimento
                </Link>
              </h3>
              <p>150 minuti alla settimana: contali senza app e senza orologio</p>
              <span className="hb-mini hb-w-min" aria-hidden="true">
                <span className="hb-min-bar"><i style={v({ "--w": "64%" })} /></span>
                <span className="hb-min-n"><b>96</b> di 150 minuti</span>
              </span>
              <ul className="hb-tl" aria-label="Da leggere">
                <li>
                  <Link href="/prenditi-cura-di-te/movimento#settimana">Che cosa conta come movimento</Link>
                </li>
                <li>
                  <Link href="/prenditi-cura-di-te/movimento/dopo-un-problema-al-cuore">Muoversi dopo un problema al cuore</Link>
                </li>
              </ul>
              <Link href="/prenditi-cura-di-te/movimento/percorso-otto-settimane" className="hb-inizia">
                Inizia: 8 settimane <ArrowRight aria-hidden />
              </Link>
            </div>
            <div className="hb-tile hb-tile-x hb-k-st">
              <Ic id="st" className="hb-art" />
              <span className="hb-wi">
                <Ic id="st" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.stress} className="hb-tile-a">
                  Stress
                </Link>
              </h3>
              <p>Due minuti di respiro guidato e i segnali per cui chiedere aiuto</p>
              <span className="hb-mini hb-w-resp" aria-hidden="true">
                <span className="hb-resp-c" />
                <span className="hb-resp-t">Inspira 4 · Espira 6</span>
              </span>
              <ul className="hb-tl" aria-label="Da leggere">
                <li>
                  <Link href="/prenditi-cura-di-te/stress#aiuto">Quando chiedere aiuto</Link>
                </li>
                <li>
                  <Link href="/prenditi-cura-di-te/sonno/non-mi-addormento">Stress e sonno</Link>
                </li>
              </ul>
              <Link href="/prenditi-cura-di-te/stress#respiro" className="hb-inizia">
                Respira 2 minuti <ArrowRight aria-hidden />
              </Link>
            </div>
          </div>
          <p className="hb-foot-note">
            <Ic id="sh" className="hb-ic" />
            <span>
              Tutto gratis, senza registrarti. <Link href={HOME_B_LINKS.curaDiTe}>Tutto il passo 5</Link>
            </span>
          </p>
          <ScaffaleStrip limit={3} id="scaffale" titolo="Dopo aver capito: il Market" stagione />
        </div>
      </section>

      {/* 5 · Sempre con te: vicino a casa e nel tempo. 5/12/2026 («60 miglioramenti», sezione 3): la tua Regione e la mappa,
          il tuo ultimo dato e il prossimo promemoria per chi è entrato, uno spazio di esempio senza registrarsi, la
          sicurezza in tre righe al posto di tre «Gratis» uguali. */}
      <section className="hb-sec" id="sempre" aria-labelledby="hb-sempre-titolo">
        <div className="hb-wrap">
          <div className="hb-sec-h">
            <p className="hb-kicker">Sempre con te</p>
            <h2 id="hb-sempre-titolo">
              Vicino a casa, <em>e nel tempo.</em>
            </h2>
          </div>
          <div className="hb-grid hb-g-sempre">
            {/* 13/12/2026 (Simone): «Segui un genitore» in evidenza, prima tessera della sezione. */}
            <div className="hb-tile hb-tile-x hb-k-ge hb-span2" id="genitore" data-testid="home-genitore">
              <span className="hb-wi">
                <Ic id="ge-genitore" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.genitore} className="hb-tile-a">
                  Segui un genitore
                </Link>
              </h3>
              <p>Le medicine in un foglio solo, la busta per il pronto soccorso, il ritorno a casa dopo un ricovero, la 104 e l’aiuto a casa. Anche se abiti in un’altra città.</p>
              <span className="hb-mini hb-w-svg hb-w-ge" aria-hidden="true">
                <svg viewBox="0 0 300 76" preserveAspectRatio="xMidYMid meet" focusable="false">
                  {(["ge-medicine", "ge-busta", "ge-calendario"] as const).map((id, i) => (
                    <g key={id} transform={`translate(${56 + i * 68} 6)`}>
                      <rect className="hb-f1" x="0" y="0" width="52" height="64" rx="10" />
                      <svg x="8" y="14" width="36" height="36">
                        <use href={`#hb-i-${id}`} />
                      </svg>
                    </g>
                  ))}
                </svg>
              </span>
              <ul className="hb-tl" aria-label="Da dove partire">
                <li>
                  <Link href="/famiglia/segui-un-genitore/prende-molte-medicine">Prende molte medicine</Link>
                </li>
                <li>
                  <Link href="/famiglia/segui-un-genitore/dopo-un-ricovero">Torna a casa dopo un ricovero</Link>
                </li>
                <li>
                  <Link href="/famiglia/segui-un-genitore/abita-lontano">Abiti lontano da lui o da lei</Link>
                </li>
              </ul>
              <Link href={HOME_B_LINKS.genitore} className="hb-inizia">
                Comincia da qui, gratis <ArrowRight aria-hidden />
              </Link>
            </div>
            <div className="hb-tile hb-tile-x hb-k-vi">
              <Ic id="vi" className="hb-art" />
              <span className="hb-wi">
                <Ic id="vi" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.vicino} className="hb-tile-a">
                  Vicino a te
                </Link>
              </h3>
              <p>Medico di famiglia, CUP, esenzioni, tempi d’attesa, guardia medica: i recapiti della tua Regione</p>
              <span className="hb-mini hb-w-svg hb-w-map" aria-hidden="true">
                <svg viewBox="0 0 240 62" preserveAspectRatio="xMidYMid slice" focusable="false">
                  <path className="hb-pk" d="M128 -4h48l10 28-32 12-30-14z" />
                  <path className="hb-rd" d="M-6 22L246 4M-6 52l252-20M62 -6l14 74M118 -6l-6 74M166 -6l22 74M18 -6l8 74M214 -6l14 74" />
                  <path className="hb-rt" d="M70 47C90 45 102 37 114 35s26 2 38-4" />
                  <circle className="hb-tu" cx="70" cy="47" r="4" />
                  <circle className="hb-on" cx="152" cy="31" r="5" />
                  <path className="hb-pin" d="M152 31c-5-6.5-8-10-8-14a8 8 0 0 1 16 0c0 4-3 7.5-8 14z" />
                  <circle className="hb-pc" cx="152" cy="17" r="2.8" />
                </svg>
              </span>
              <ul className="hb-tl" aria-label="Da leggere">
                <li>
                  <Link href="/vicino-a-te#esenzioni">Esenzione dal ticket</Link>
                </li>
                <li>
                  <Link href="/vicino-a-te#tempi">Se il CUP non trova posto</Link>
                </li>
              </ul>
              <Link href="/vicino-a-te#regione" className="hb-inizia">
                Scegli la tua Regione <ArrowRight aria-hidden />
              </Link>
            </div>
            <div className="hb-tile hb-tile-x hb-k-te">
              <Ic id="te" className="hb-art" />
              <span className="hb-wi">
                <Ic id="te" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.neltempo} className="hb-tile-a">
                  Nel tempo
                </Link>
              </h3>
              <p>I referti in ordine, l’andamento dei valori, i promemoria</p>
              <MiniAndamento />
              <TesseraPersonale tipo="promemoria" />
              <ul className="hb-tl" aria-label="Da leggere">
                <li>
                  <Link href="/la-mia-scheda">La tua salute in una pagina</Link>
                </li>
                <li>
                  <Link href="/vicino-a-te#fascicolo">Dal Fascicolo sanitario al tuo spazio</Link>
                </li>
              </ul>
              <Link href="/area-personale/nel-tempo" className="hb-inizia">
                Apri il tuo andamento <ArrowRight aria-hidden />
              </Link>
            </div>
            <div className="hb-tile hb-tile-x hb-k-te hb-k-sp hb-span2" id="spazio">
              <span className="hb-wi">
                <Ic id="lucchetto" />
              </span>
              <h3>
                <Link href={HOME_B_LINKS.spazio} className="hb-tile-a">
                  Il tuo spazio, gratis
                </Link>
              </h3>
              <p>I referti in ordine, i diari della salute, la mappa del Punto di Partenza, i promemoria e i tuoi familiari: in un posto solo, che vedi solo tu.</p>
              <span className="hb-mini hb-w-svg hb-w-sp" aria-hidden="true">
                <svg viewBox="0 0 300 76" preserveAspectRatio="xMidYMid meet" focusable="false">
                  <g transform="translate(56 6)">
                    <rect className="hb-f1" x="0" y="0" width="52" height="64" rx="8" />
                    <path className="hb-ln" d="M11 16h30M11 27h30M11 38h20" />
                  </g>
                  <g transform="translate(124 6)">
                    <rect className="hb-f1" x="0" y="0" width="52" height="64" rx="8" />
                    <path className="hb-ln" d="M9 48L19 34 29 40 43 20" />
                  </g>
                  <g transform="translate(192 6)">
                    <rect className="hb-f1" x="0" y="0" width="52" height="64" rx="8" />
                    <path className="hb-f2" d="M26 15a10 10 0 0 0-10 10v9l-4 6h28l-4-6v-9a10 10 0 0 0-10-10z" />
                    <circle className="hb-lb" cx="26" cy="46" r="3.5" />
                  </g>
                </svg>
              </span>
              <ul className="hb-sicuro" aria-label="Come teniamo i tuoi dati">
                <li>
                  <b>Dove</b> Su server in Europa, cifrati.
                </li>
                <li>
                  <b>Chi li vede</b> Solo tu, e chi decidi tu.
                </li>
                <li>
                  <b>Quando vuoi</b> Li scarichi o li cancelli con un tocco.
                </li>
              </ul>
              <div className="hb-sp-act">
                <Link href={readFlags().demoMode ? "/accedi#demo-titolo" : "/referti/esempio"} className="hb-inizia" data-testid="home-spazio-esempio">
                  Guarda uno spazio di esempio <ArrowRight aria-hidden />
                </Link>
                <Link href="/famiglia" className="hb-tl-1">
                  Anche per un genitore o un figlio
                </Link>
                <Link href="/sicurezza-e-privacy" className="hb-tl-1">
                  Sicurezza e privacy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5/12/2026 (punto 17): il tema del mese, un motivo per tornare. */}
      <TemaDelMese iniziale={0} />

      {/* 6 · Perché fidarsi, in quattro righe */}
      <section className="hb-sec hb-sec-trust" aria-label="Perché fidarsi">
        <div className="hb-wrap">
          <div className="hb-trust">
            <div>
              <Ic id="dono" className="hb-ic" />
              <b>Gratis per capire</b>
              <span>Paghi solo quando carichi un referto o chiedi un medico.</span>
            </div>
            <div>
              <Ic id="scudo" className="hb-ic" />
              <b>Mai diagnosi</b>
              <span>Ti aiutiamo ad arrivare dal medico preparato.</span>
            </div>
            <div>
              <Ic id="bilancia" className="hb-ic" />
              <b>Prove dichiarate</b>
              <span>Per ogni argomento ti diciamo quanto è sicuro.</span>
            </div>
            <div>
              <Ic id="lucchetto" className="hb-ic" />
              <b>I tuoi dati restano tuoi</b>
              <span>Li cancelli quando vuoi, con un tocco.</span>
            </div>
          </div>
          {/* Segnaposto voluto da Simone (16/11/2026) finché non dà i dati veri: si vede che manca, non si inventa. */}
          <p className="hb-trust-chi">
            <Link href="/chi-siamo">Chi c’è dietro</Link>
            {titolare ? (
              <span>
                {titolare.name}
                {titolare.address ? ` · ${titolare.address}` : ""} · P.IVA {titolare.vat}
              </span>
            ) : (
              <span className="hb-todo" data-segnaposto="titolare">
                Nome, sede e P.IVA: da completare
              </span>
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
