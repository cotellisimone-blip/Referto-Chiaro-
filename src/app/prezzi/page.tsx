import { pageTitle } from "@/lib/seo";
import "@/components/offerta/offerta.css";
import type { Metadata } from "next";
import Link from "next/link";
import { EXAM_GUIDE_COUNT } from "@/content/guides";
import { PercorsoSezioni } from "@/components/sezioni/parts";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Gift,
  Wallet,
  Clock3,
  UserRound,
} from "lucide-react";
import { OFFER_ICON, OfferPrice } from "@/components/offerta/service-triad";
import { FaqList } from "@/components/ui/faq-list";
import { Wave } from "@/components/ui/wave";
import { publicOfferItems } from "@/domain/prestazioni/offerta-completa";
import { PARERE_HREF, mediciEnabled, secondoParereEnabled, videoconsultoEnabled } from "@/lib/medici";
import { prestazionePrice } from "@/domain/prestazioni/listino";
import { PrestoMedico } from "@/components/site/presto-medico";
import {
  PRESTAZIONI,
  type PrestazioneKind,
} from "@/domain/prestazioni/listino";
import { cancelTerms } from "@/domain/prestazioni/engine";
import {
  PRICE_NOTE,
  firstRefertoCents,
  formatEuro,
  priceCents,
  publicPricesEnabled,
  upgradeCostCents,
  upgradeEnabled,
  serviceStart,
} from "@/domain/offerta";
import { PageLd, capisciServiceLd } from "@/components/site/page-ld";
import { ConvenienzaPrezzi } from "@/components/offerta/convenienza";
import { pacchettoDisplay } from "@/domain/convenienza";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

export const metadata: Metadata = {
  title: pageTitle("Quanto costa farsi spiegare un referto"),
  description: mediciEnabled()
    ? videoconsultoEnabled()
      ? "I servizi di Cura Privata a confronto: referto spiegato, videoconsulto e secondo parere. Che cosa includono, tempi e prezzo."
      : "I servizi di Cura Privata a confronto: referto spiegato e secondo parere scritto. Che cosa includono, tempi e prezzo."
    : "Quanto costa Cura Privata: il primo referto spiegato, i successivi e che cosa è gratis. Che cosa include, tempi e prezzo, prima di pagare.",
  alternates: { canonical: "/prezzi" },
};

const START_LABEL: Record<PrestazioneKind, string> = {
  domicilio: "Richiedi la visita",
  video: "Prenota il videoconsulto",
  parere: "Richiedi il secondo parere",
};

const PAY_FAQ_ALL = [
  [
    "Perché il primo referto costa meno?",
    `Per farti provare il servizio: il primo referto che fai spiegare costa ${formatEuro(firstRefertoCents())}, una sola volta per persona. Dal secondo, ${formatEuro(priceCents("capisci"))} per referto, oppure ${pacchettoDisplay().each} con il pacchetto da 3. E se il primo non ti convince, entro 14 giorni ti rimborsiamo.`,
  ],
  [
    "Quando pago?",
    "Solo alla fine del percorso di richiesta, dopo aver visto prezzo e tempi. Con un medico paghi solo dopo che ha confermato. Nessun rinnovo automatico, nemmeno per il pacchetto e il piano Famiglia.",
  ],
  [
    "Posso annullare un videoconsulto?",
    cancelTerms("video"),
  ],
  [
    "E se il medico non può accettare il mio caso?",
    "Se il medico ritiene che la documentazione non basti o che serva una visita in presenza, il caso non viene preso in carico e il pagamento ti viene restituito. Le condizioni complete saranno pubblicate prima del lancio.",
  ],
  [
    "Posso passare da un servizio all'altro?",
    "Sì: i documenti che hai già caricato restano nella tua area personale e non li ricarichi. Se inizi con «Capisci il tuo referto» e poi vuoi parlarne con un medico, riparti da dove eri.",
  ],
  [
    "Come pago?",
    "Con carta, tramite un fornitore di pagamenti certificato: Cura Privata non vede né conserva i dati della carta.",
  ],
] as const;
// 3/12/2026: senza videoconsulto, niente domanda sull'annullarlo.
const PAY_FAQ = PAY_FAQ_ALL.filter(([q]) => videoconsultoEnabled() || !q.includes("videoconsulto"));

/**
 * Prezzi, grafica «Luce»: i quattro servizi a confronto, righe allineate tra le schede (per chi, prezzo, tempi,
 * che cosa include, azione). Nomi, prezzi e tempi arrivano dal listino unico.
 */
export default function PrezziPage() {
  const prices = publicPricesEnabled();
  const medici = mediciEnabled();
  const upgrade = upgradeEnabled() && medici;
  const items = publicOfferItems();
  // 17/11/2026 (20 interventi, punto 4): senza medici c'è un solo servizio a pagamento. Una scheda sola non sta in una
  // griglia da quattro (restava una colonna stretta nel vuoto): diventa una scheda larga, con «Che cosa include» in vista.
  const solo = items.length === 1;
  const capisciPrezzo = !prices
    ? "a referto"
    : firstRefertoCents() < priceCents("capisci")
      ? `il primo ${formatEuro(firstRefertoCents())}, poi ${formatEuro(priceCents("capisci"))}`
      : `${formatEuro(priceCents("capisci"))} a referto`;
  const scelte = [
    { id: "esami", chi: "Non so quali esami fare alla mia età", cosa: "Gli esami per te", prezzo: "gratis", nota: "Gli esami di base e gli screening gratuiti del Servizio sanitario, per età.", href: "/prevenzione/esami-di-base", azione: "Vedi gli esami" },
    { id: "parola", chi: "Voglio sapere che cosa misura un esame", cosa: "Guide e glossario", prezzo: "gratis", nota: `${EXAM_GUIDE_COUNT} esami spiegati e le parole dei referti.`, href: "/guide", azione: "Apri le guide" },
    { id: "referto", chi: "Ho un referto e voglio capire i miei valori", cosa: "Capisci il referto", prezzo: capisciPrezzo, nota: "Ogni valore con la sua riga, le domande per il medico e la guida personale. Paghi dopo aver visto il prezzo.", href: "/lettura-referti", azione: "Carica un referto" },
    medici && !videoconsultoEnabled()
      ? { id: "medico", chi: "Voglio un altro parere su un referto", cosa: "Un secondo parere scritto", prezzo: secondoParereEnabled() ? (prices ? `${prestazionePrice("parere")}, tutto compreso` : "onorario + servizio") : "in arrivo", nota: "Uno specialista verificato legge i tuoi documenti e ti risponde per iscritto. Paghi solo se accetta il caso.", href: "/secondo-parere", azione: "Vedi come funziona" }
      : medici
      ? { id: "medico", chi: "Voglio parlarne con un medico", cosa: "Un medico in video", prezzo: prices ? `${prestazionePrice("video")}, prezzo fisso` : "prezzo fisso", nota: "Paghi solo dopo che il medico ha confermato l’orario. Non per le urgenze.", href: "/secondo-parere", azione: "Vedi i medici" }
      : { id: "medico", chi: "Voglio parlarne con un medico", cosa: "Un medico", prezzo: "in arrivo", nota: "Il servizio non è ancora attivo: ti avvisiamo quando parte.", href: "/secondo-parere", azione: "Avvisami" },
  ];
  return (
    <>
      <PageLd path="/prezzi" meta={metadata} name="Prezzi" service={capisciServiceLd()} />
      <section
        aria-labelledby="prezzi-titolo"
        className="page-hero page-hero-wave"
      >
        <div className="container-rc page-hero-inner page-hero-overlap">
          <div className="tm ds ds-bare">
            <PercorsoSezioni />
            <p className="ds-sec-tag ds-sec-tag-2">
              <span>€</span> Prezzi
            </p>
          </div>
          <h1 id="prezzi-titolo" className="page-title mt-4 max-w-[16ch]">
            Un prezzo chiaro, <em>prima di pagare.</em>
          </h1>
          <p className="lead mt-5 max-w-[40rem]">
            {medici
              ? "Molto è gratis. Paghi solo il referto spiegato e il medico. "
              : "Molto è gratis. Paghi solo il referto spiegato, valore per valore. "}
            {/* Su telefono «niente rinnovi» lo dicono già le domande sui pagamenti. */}
            <span className="max-sm:hidden">Niente rinnovi automatici. </span>In questa versione dimostrativa nessun
            pagamento è reale.
          </p>
          <p className="mt-4 text-[1.0625rem]">
            <Link href="/cura-privata-o-un-ai-gratuita" className="link font-semibold">
              Perché pagare, se un’AI gratuita legge il referto?
            </Link>
          </p>
        </div>
        <Wave className="text-canvas" />
      </section>

      <section aria-label="Confronto dei servizi" className="price-section">
        <div className="container-rc">
          {/* 27/11/2026 (fase 6, esperto dei testi: «Prezzi come pagina di decisione»): prima di tutto, da che cosa parti.
              Ogni situazione ha una risposta sola, con il suo prezzo e il pulsante giusto. */}
          <section aria-labelledby="prezzi-scegli" className="mb-8 sm:mb-14" data-testid="prezzi-scegli">
            <h2 id="prezzi-scegli" className="display-lg max-w-3xl">
              Che cosa ti serve?
            </h2>
            <ul className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-5">
              {scelte.map((x) => (
                <li key={x.chi} className="tile-card" data-scelta={x.id}>
                  <div className="min-w-0">
                    <p className="tile-card-title">«{x.chi}»</p>
                    <p className="tile-card-text">
                      <b>{x.cosa}</b> · {x.prezzo}
                    </p>
                    {/* Su telefono la pagina resta sotto le 7 schermate: la nota si legge da computer e nella pagina di arrivo. */}
                    <p className="tile-card-text hidden sm:block">{x.nota}</p>
                    <Link href={x.href} className="link mt-2 inline-flex min-h-11 items-center font-semibold">
                      {x.azione} <ArrowRight aria-hidden className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-3xl text-[1.0625rem] text-ink-soft">
              Stai male adesso? Non è un caso per noi: chiama il 112.
              <span className="hidden sm:inline"> Di notte e nei festivi, per un consiglio, la guardia medica (116117 in Lombardia e in molte regioni).</span>
            </p>
          </section>
          {/* 22/11/2026 (analisi di chiarezza, punti 24 e 29): prima di tutto, che cosa è gratis e che cosa si paga. */}
          <div className="price-split" data-testid="gratis-pagamento">
            <section className="price-split-col price-split-free" aria-labelledby="prezzi-gratis">
              <h2 id="prezzi-gratis">
                <Gift aria-hidden /> Gratis
              </h2>
              <ul>
                <li>
                  <b>Passo 1 · Inizia da te</b>: il Punto di Partenza e la tua mappa
                </li>
                <li>
                  <b>Passo 2 · Gli esami per te</b>: esami di base e screening per età
                </li>
                <li>
                  <b>Passo 5 · Prenditi cura di te</b>: sonno, intestino, integratori spiegati
                </li>
                <li>
                  <b>Il tuo spazio</b>: referti in ordine, diari della salute, promemoria
                </li>
                <li>
                  <b>Guide e glossario</b>: {EXAM_GUIDE_COUNT} esami spiegati
                </li>
              </ul>
            </section>
            <section className="price-split-col price-split-pay" aria-labelledby="prezzi-pagamento">
              <h2 id="prezzi-pagamento">
                <Wallet aria-hidden /> A pagamento
              </h2>
              <ul>
                <li>
                  <b>Passo 3 · Capisci il referto</b>:{" "}
                  {prices && firstRefertoCents() < priceCents("capisci")
                    ? `il primo ${formatEuro(firstRefertoCents())} (una volta per persona), poi ${formatEuro(priceCents("capisci"))}, con la guida personale`
                    : prices
                      ? `${formatEuro(priceCents("capisci"))} a referto, con la guida personale`
                      : "a referto, con la guida personale"}
                </li>
                {medici && !videoconsultoEnabled() ? (
                  <li>
                    <b>Passo 4 · Un secondo parere scritto</b>: {secondoParereEnabled() ? (prices ? `${prestazionePrice("parere")}: onorario dello specialista + servizio` : "onorario dello specialista + servizio") : "in arrivo"}
                  </li>
                ) : medici ? (
                  <li>
                    <b>Passo 4 · Un medico in video</b>: {prices ? `${prestazionePrice("video")}, prezzo fisso` : "prezzo fisso"}
                    {secondoParereEnabled() ? "; secondo parere a parte" : "; il secondo parere è in arrivo"}
                  </li>
                ) : (
                  <li>
                    <b>Passo 4 · Un medico</b>: in arrivo
                  </li>
                )}
                <li>
                  <b>Integratori e probiotici</b>: non li vendiamo noi. Dal{" "}
                  <Link href="/market" className="link">
                    Market
                  </Link>{" "}
                  vai alla farmacia online e paghi il suo prezzo
                </li>
              </ul>
            </section>
          </div>
          <ul className="price-grid" data-solo={solo ? "true" : undefined}>
            {items.map((s) => {
              const Icon = OFFER_ICON[s.icon];
              // 22/11/2026: il secondo parere spento è «In arrivo»: niente «Richiedi», si chiede di essere avvisati.
              const inArrivo = s.kind === "parere" && !secondoParereEnabled();
              const start = inArrivo
                ? { href: PARERE_HREF, label: "Avvisami quando parte" }
                : s.kind
                  ? {
                      href: PRESTAZIONI[s.kind].startHref,
                      label: START_LABEL[s.kind],
                    }
                  : serviceStart(s.coreId!);
              return (
                <li key={s.key} className={`tone-${s.tone}`}>
                  <article
                    className="price-card"
                    aria-labelledby={`prezzo-${s.key}`}
                    data-servizio={s.key}
                  >
                    <div className="price-card-head">
                      <span aria-hidden className="tile-ico tile-ico-tone">
                        <Icon />
                      </span>
                      <h2 id={`prezzo-${s.key}`} className="price-card-name">
                        {s.name}
                      </h2>
                    </div>
                    <p className="price-card-for">{s.forWhom}</p>
                    <div className="price-card-price">
                      {/* 2/12/2026: su telefono «prezzo fisso» sta accanto alla cifra, la pagina resta sotto le 7 schermate. */}
                      {prices ? <OfferPrice item={s} size="lg" className={s.coreId ? undefined : "max-sm:flex max-sm:items-baseline max-sm:gap-x-3"} /> : null}
                    </div>
                    <p className="svc-meta price-card-time">
                      <Clock3 aria-hidden />
                      {inArrivo ? "In arrivo: stiamo cercando lo specialista. Lascia l'email e ti avvisiamo." : s.timing}
                    </p>
                    {solo ? (
                      <div className="price-solo-incl">
                        <h3>Che cosa include</h3>
                        <p className="svc-meta">
                          <UserRound aria-hidden />
                          {s.who}
                        </p>
                        <ul>
                          {s.includes.map((x) => (
                            <li key={x}>
                              <Check aria-hidden />
                              {x}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <details className="price-details">
                        <summary>
                          Che cosa include{" "}
                          <ChevronDown aria-hidden className="h-5 w-5" />
                        </summary>
                        <p className="svc-meta">
                          <UserRound aria-hidden />
                          {s.who}
                        </p>
                        <ul>
                          {s.includes.map((x) => (
                            <li key={x}>
                              <Check aria-hidden />
                              {x}
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                    <div className="price-card-foot">
                      <Link
                        href={start.href}
                        className="btn btn-primary w-full"
                      >
                        {start.label}{" "}
                        <ArrowRight aria-hidden className="btn-arrow h-5 w-5" />
                      </Link>
                      <Link
                        href={s.href}
                        className="link inline-flex min-h-11 items-center justify-center font-semibold"
                      >
                        Dettagli del servizio
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 px-1 text-[1rem] text-muted">{PRICE_NOTE}</p>
          {/* 2/12/2026 («Battere i concorrenti», P1–P7, S2): pagare meno, garanzie, confronto con il mercato. */}
          {prices ? <ConvenienzaPrezzi medici={medici} /> : null}
          {medici ? null : <PrestoMedico className="mt-8" />}
          {upgrade && prices && videoconsultoEnabled() ? (
            <p className="mt-4 rounded-2xl bg-mist px-5 py-4 text-lg text-ink">
              Hai già usato «Capisci il tuo referto»? Per parlarne con un medico
              ti scaliamo quanto pagato per il referto:{" "}
              {formatEuro(upgradeCostCents("capisci", "parla-con-un-medico"))}.
            </p>
          ) : null}
        </div>
      </section>

      {/* 22/11/2026 (analisi di chiarezza, punto 25, sì di Simone): il piano Famiglia (una proposta) non sta più tra i
          prezzi, dove sembrava un abbonamento da comprare. Resta descritto in /famiglia#piano. */}

      <section aria-labelledby="pagamenti-titolo" className="section-tight">
        <div className="container-rc grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <p className="eyebrow">Pagamenti</p>
            <h2 id="pagamenti-titolo" className="display-lg mt-3">
              Senza sorprese.
            </h2>
            {/* Su telefono basta il titolo: le stesse cose le dicono le domande qui sotto. */}
            <p className="lead mt-4 max-sm:hidden">
              Vedi sempre prezzo e tempi prima di pagare.
              {medici ? " Con un medico, paghi solo dopo la sua conferma." : ""}
            </p>
          </div>
          <FaqList items={(medici ? PAY_FAQ : PAY_FAQ.map(([q, a]) => [q, a.replace(" Con un medico paghi solo dopo che ha confermato.", "")]).filter(([q, a]) => !/medic|visita/i.test(q + a))).map(([q, a]) => ({ q, a }))} />
        </div>
      </section>
    </>
  );
}
