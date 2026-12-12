import { Fragment } from "react";
import Link from "next/link";
import { IndiceAgganciato } from "@/components/malattie/indice-agganciato";
import { HomeSimboli, Ic } from "@/components/home-b/simboli";
import { DiariSimboli } from "@/components/diari/disegni";
import { MalattieSimboli } from "@/components/malattie/simboli";
import { BloccoView, Fiducia, Fonti } from "@/components/sonno/pagina";
import { SCREENING_PROBLEMI, SCREENING_PROGRAMMI, SCREENING_SPIEGAZIONI, getScreeningPagina, screeningHref, type ScreeningPagina } from "@/content/screening";
import { ScreeningSimboli } from "./simboli";
import { FigurePallini } from "./pallini";
import { EsameDisegnato } from "./esami";
import "@/components/temi/temi.css";
import "@/components/diari/diari.css";
import "@/components/malattie/malattie.css";
import "@/components/sonno/sonno.css";
import "@/components/strumenti-salute/strumenti.css";
import "@/components/stress/stress.css";
import "./screening.css";

/**
 * Le pagine della sezione screening (12/12/2026, quarta «sezione più debole»): stessa veste di sonno, stress e
 * movimento, colore «sc» (lo stesso della tessera Screening). I programmi hanno l'esame disegnato dopo la sezione
 * «com'è l'esame» e i numeri a pallini dentro la sezione «i numeri».
 */

const TIPO: Record<ScreeningPagina["tipo"], string> = { problema: "La tua situazione", programma: "Uno screening", spiegazione: "Per capire" };

export function BricioleScreening({ ultima }: { ultima: string }) {
  return (
    <nav aria-label="Sei qui">
      <p className="ht-crumb">
        <Link prefetch={false} href="/">Home</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/prevenzione">Prevenzione</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/prevenzione/screening">Screening</Link> <span aria-hidden>/</span>{" "}
        <span>{ultima}</span>
      </p>
    </nav>
  );
}

export function FineScreening() {
  return (
    <section className="ht-sec ht-end" aria-label="Da qui">
      <div className="ht-wrap">
        <div className="ht-azioni">
          <Link prefetch={false} href="/prevenzione/screening#che-cosa-mi-spetta" className="ht-btn">
            Che cosa mi spetta <Ic id="go" className="ht-ic" />
          </Link>
          <Link prefetch={false} href="/prevenzione/screening#screening-porte" className="ht-btn ht-btn-line">
            Tutta la sezione screening
          </Link>
          <Link prefetch={false} href="/lettura-referti" className="ht-btn ht-btn-line">
            Capire un referto
          </Link>
        </div>
        <p className="ht-112">Lo screening è per chi sta bene. Se hai un disturbo nuovo, parlane con il medico di famiglia senza aspettare la lettera. Di notte e nei festivi c’è la guardia medica, gratuita: il 116117 in Lombardia e in molte regioni; per un malessere improvviso e grave, il 112.</p>
      </div>
    </section>
  );
}

/** Invito allo strumento «Che cosa mi spetta», dopo la prima sezione. */
export function InvitoSpetta() {
  return (
    <Link prefetch={false} href="/prevenzione/screening#che-cosa-mi-spetta" className="sn-av-invito" data-testid="invito-spetta">
      <span className="sn-av-invito-ico" aria-hidden="true">
        <Ic id="sc-spetta" />
      </span>
      <span className="sn-av-invito-txt">
        <span className="ht-kicker">Trenta secondi · Gratis · Resta sul tuo telefono</span>
        <span className="sn-av-invito-t">Che cosa mi spetta, e quando</span>
        <span className="sn-av-invito-d">Anno di nascita e Regione: gli screening gratuiti per te o per un familiare, con il prossimo invito e il promemoria.</span>
      </span>
      <span className="ht-btn sn-av-invito-btn">
        Scoprilo <Ic id="go" className="ht-ic" />
      </span>
    </Link>
  );
}

function ElencoCapire({ voci }: { voci: { href: string; ico: string; t: string; d: string }[] }) {
  return (
    <ul className="sn-capire">
      {voci.map((v) => (
        <li key={v.href}>
          <Link prefetch={false} href={v.href} className="sn-capire-a">
            <span className="sn-capire-ico" aria-hidden="true">
              <Ic id={v.ico} />
            </span>
            <span>
              <span className="sn-capire-t">{v.t}</span>
              <span className="sn-capire-d">{v.d}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Le porte della sezione (punto 1), nell'hub /prevenzione/screening. */
export function ScreeningPorte() {
  return (
    <section className="ht-sec ml-sec sn scr sn-porte" id="screening-porte" aria-labelledby="screening-porte-t">
      <ScreeningSimboli />
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Da dove parti?</p>
          <h2 id="screening-porte-t" className="ml-h2">
            Che cosa ti sta succedendo?
          </h2>
          <p className="ml-p">Scegli la situazione che ti somiglia: ogni pagina dice che cosa vuol dire, che cosa fare e a chi chiedere.</p>
        </div>
        <ul className="sn-porte-l">
          {SCREENING_PROBLEMI.map((p) => (
            <li key={p.slug}>
              <Link prefetch={false} href={screeningHref(p.slug)} className="sn-porta" data-testid={`porta-${p.slug}`}>
                <span className="sn-porta-ico" aria-hidden="true">
                  <Ic id={p.icona} />
                </span>
                <span className="sn-porta-t">«{p.porta}»</span>
                <span className="sn-porta-go" aria-hidden="true">
                  <Ic id="go" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** I sei programmi, uno per scheda, con età e intervallo (punto 4). */
export function ScreeningProgrammi() {
  const ETA: Record<string, { eta: string; ogni: string }> = {
    "seno-mammografia": { eta: "Donne 50–69 (45–74 in Lombardia)", ogni: "Ogni 2 anni" },
    "collo-dell-utero-test-hpv": { eta: "Donne 25–64", ogni: "Ogni 3 o 5 anni" },
    "colon-retto-sangue-occulto": { eta: "Tutti 50–69 (fino a 74 in Lombardia)", ogni: "Ogni 2 anni" },
    "prostata-psa": { eta: "Uomini 50–69, programma in Lombardia", ogni: "Dipende dal valore" },
    "polmone-tac": { eta: "Forti fumatori ed ex, di solito 55–74", ogni: "Nei centri della rete" },
    "epatite-c": { eta: "Nati dal 1969 al 1989", ogni: "Una volta" },
  };
  return (
    <section className="ht-sec ml-sec sn scr" id="programmi" aria-labelledby="programmi-t">
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Uno per pagina</p>
          <h2 id="programmi-t" className="ml-h2">
            I sei screening gratuiti
          </h2>
          <p className="ml-p">I primi tre arrivano con una lettera in tutta Italia. Gli altri tre sono per gruppi precisi o in alcune Regioni.</p>
        </div>
        <ul className="scr-prog">
          {SCREENING_PROGRAMMI.map((p) => (
            <li key={p.slug}>
              <Link prefetch={false} href={screeningHref(p.slug)} className="scr-prog-a" data-testid={`programma-${p.slug}`}>
                <span className="scr-prog-ico" aria-hidden="true">
                  <Ic id={p.icona} />
                </span>
                <span className="scr-prog-t">{p.porta}</span>
                <span className="scr-prog-eta">{ETA[p.slug].eta}</span>
                <span className="scr-prog-ogni">{ETA[p.slug].ogni}</span>
                <span className="scr-prog-go" aria-hidden="true">
                  <Ic id="go" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Le pagine per capire. */
export function ScreeningCapire() {
  return (
    <section className="ht-sec ml-sec sn scr" id="per-capire" aria-labelledby="per-capire-t">
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Per capire</p>
          <h2 id="per-capire-t" className="ml-h2">
            Numeri, vaccino, paure, casi particolari
          </h2>
        </div>
        <ElencoCapire voci={SCREENING_SPIEGAZIONI.map((p) => ({ href: screeningHref(p.slug), ico: p.icona, t: p.porta, d: p.riga }))} />
      </div>
    </section>
  );
}

export function ScreeningPaginaView({ p }: { p: ScreeningPagina }) {
  const av = p.autovalutazione;
  const dopoEsame = p.esame ? (p.sezioni.find((s) => s.id === "come-e-l-esame" || s.id === "come-si-usa")?.id ?? p.sezioni[0].id) : null;
  const dopoNumeri = p.numeri ? (p.sezioni.find((s) => s.id === "i-numeri")?.id ?? p.sezioni[p.sezioni.length - 1].id) : null;
  const indice = [
    ...p.sezioni.map((s) => ({ id: s.id, label: s.titolo.length > 34 ? s.kicker : s.titolo })),
    ...(p.esame ? [{ id: "com-e-l-esame", label: "L'esame disegnato" }] : []),
    ...(p.quandoChiamare ? [{ id: "quando-chiamare", label: "Quando chiamare" }] : []),
    { id: "domande", label: "Domande per il medico" },
    { id: "fonti", label: "Fonti" },
  ];
  return (
    <div className="ht ht-sc ml sn scr" data-screening={p.slug}>
      <HomeSimboli />
      <DiariSimboli />
      <MalattieSimboli />
      <ScreeningSimboli />

      <section className="ht-hero ml-hero" aria-labelledby="ht-titolo">
        <Ic id={p.icona} className="ht-art" />
        <div className="ht-wrap">
          <BricioleScreening ultima={p.porta} />
          <div className="ht-hero-g">
            <span className="ht-ico" aria-hidden="true">
              <Ic id={p.icona} />
            </span>
            <div>
              <p className="ht-kicker">
                Screening · {TIPO[p.tipo]}
                <span className="ht-stato">Bozza</span>
              </p>
              <h1 id="ht-titolo">
                {p.titolo} <em><span>{p.em}</span></em>
              </h1>
            </div>
          </div>

          <div className="ml-breve" aria-labelledby="ml-breve-t">
            <p id="ml-breve-t" className="ml-breve-t">
              In breve
            </p>
            <ol>
              {p.inBreve.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ol>
          </div>
          <Fiducia aggiornato={p.aggiornato} fonti={p.fonti.length} />

          <nav className="ml-indice" id="indice-pagina" aria-label="In questa pagina">
            <p className="ml-indice-t">In questa pagina</p>
            <ul>
              {indice.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`}>{i.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <IndiceAgganciato voci={indice} ancora="indice-pagina" />

      {p.sezioni.map((s, i) => (
        <Fragment key={s.id}>
          <section className="ht-sec ml-sec" id={s.id} aria-labelledby={`${s.id}-t`}>
            <div className="ht-wrap">
              <div className="ml-col sn-col">
                <p className="ht-kicker">{s.kicker}</p>
                <h2 id={`${s.id}-t`} className="ml-h2">
                  {s.titolo}
                </h2>
                {s.blocchi.map((b, j) => (
                  <BloccoView key={j} b={b} />
                ))}
              </div>
              {s.id === dopoNumeri && p.numeri ? <FigurePallini numeri={p.numeri} /> : null}
              {i === 0 && av ? <InvitoSpetta /> : null}
            </div>
          </section>
          {s.id === dopoEsame && p.esame ? <EsameDisegnato esame={p.esame} /> : null}
        </Fragment>
      ))}

      {p.quandoChiamare ? (
        <section className="ht-sec ml-sec" id="quando-chiamare" aria-labelledby="quando-chiamare-t">
          <div className="ht-wrap">
            <div className="ml-col">
              <p className="ht-kicker">Da non aspettare</p>
              <h2 id="quando-chiamare-t" className="ml-h2">
                Quando chiamare
              </h2>
            </div>
            <div className="ml-allarme">
              <div className="ml-allarme-c ml-sos">
                <p className="ml-allarme-h">
                  <span className="ml-allarme-ico" aria-hidden="true">
                    <Ic id="allarme" />
                  </span>
                  <span>
                    Chiama subito il <b>112</b>
                  </span>
                </p>
                <ul>
                  {p.quandoChiamare.subito.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <a className="ml-chiama" href="tel:112">
                  Chiama il 112
                </a>
              </div>
              <div className="ml-allarme-c ml-presto">
                <p className="ml-allarme-h">
                  <span className="ml-allarme-ico" aria-hidden="true">
                    <Ic id="me" />
                  </span>
                  <span>Senti il medico a breve</span>
                </p>
                <ul>
                  {p.quandoChiamare.presto.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <p className="ml-guardia">Di notte e nei festivi c’è la guardia medica, gratuita: il 116117 in Lombardia e in molte regioni, altrove il numero della tua ASL.</p>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="ht-sec ml-sec" id="domande" aria-labelledby="domande-t">
        <div className="ht-wrap">
          <div className="ml-domande">
            <div className="ml-domande-h">
              <span className="ml-domande-ico" aria-hidden="true">
                <Ic id="domande" />
              </span>
              <div>
                <p className="ht-kicker">Da portare alla visita</p>
                <h2 id="domande-t" className="ml-h2">
                  Domande per il medico
                </h2>
              </div>
            </div>
            <ol className="ml-domande-l">
              {p.domande.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ol>
            <div className="ml-domande-azioni">
              <Link prefetch={false} href="/prevenzione/screening#che-cosa-mi-spetta" className="ht-btn">
                Il foglio con i tuoi screening <Ic id="go" className="ht-ic" />
              </Link>
              <Link prefetch={false} href="/strumenti/preparati-alla-visita" className="ht-btn ht-btn-line">
                Preparati alla visita
              </Link>
            </div>
          </div>
        </div>
      </section>

      {p.faq.length ? (
        <section className="ht-sec ml-sec" id="faq" aria-labelledby="faq-t">
          <div className="ht-wrap">
            <div className="ml-col">
              <p className="ht-kicker">Domande frequenti</p>
              <h2 id="faq-t" className="ml-h2">
                Quello che ci si chiede
              </h2>
            </div>
            <div className="dr-faq ml-faq">
              {p.faq.map((f) => (
                <details key={f.d}>
                  <summary>{f.d}</summary>
                  <p>{f.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="ht-sec ml-sec" aria-labelledby="correlate-t">
        <div className="ht-wrap">
          <div className="ht-sec-h">
            <p className="ht-kicker">Nella sezione screening</p>
            <h2 id="correlate-t">Da leggere dopo</h2>
          </div>
          <ul className="ml-correlate">
            {p.correlate.map((s) => {
              const c = getScreeningPagina(s)!;
              return (
                <li key={s} className="ht-sc">
                  <Link prefetch={false} href={screeningHref(c.slug)} className="ml-area">
                    <span className="ml-area-ico" aria-hidden="true">
                      <Ic id={c.icona} />
                    </span>
                    <span className="ml-area-k">{TIPO[c.tipo]}</span>
                    <span className="ml-area-t">{c.porta}</span>
                    <span className="ml-area-d">{c.riga}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Fonti
        fonti={p.fonti}
        aggiornato={p.aggiornato}
        regole="Questa pagina spiega e non fa diagnosi; non legge i tuoi esami. Età e intervalli sono quelli dei programmi pubblici citati: conta sempre quello che scrive la tua lettera, e con una storia familiare i controlli li decide il medico."
      />
      <FineScreening />
    </div>
  );
}
