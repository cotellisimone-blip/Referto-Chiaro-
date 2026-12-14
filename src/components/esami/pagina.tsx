import { Fragment } from "react";
import Link from "next/link";
import { IndiceAgganciato } from "@/components/malattie/indice-agganciato";
import { HomeSimboli, Ic } from "@/components/home-b/simboli";
import { DiariSimboli } from "@/components/diari/disegni";
import { MalattieSimboli } from "@/components/malattie/simboli";
import { BloccoView, Fiducia, Fonti } from "@/components/sonno/pagina";
import { ESAMI_PROBLEMI, ESAMI_SPIEGAZIONI, ESAMI_STRUMENTI_ELENCO, SCHEDE_ESAMI, TAPPI, DIGIUNO_TESTO, PREZZI_AGGIORNATI, esamiHref, getEsamiPagina, type EsamiPagina } from "@/content/esami";
import { EsamiSimboli } from "./simboli";
import { FalsiAllarmi, Provette, ViaggioCampione } from "./disegni";
import { StrumentoEsami } from "./strumenti";
import "@/components/temi/temi.css";
import "@/components/diari/diari.css";
import "@/components/malattie/malattie.css";
import "@/components/sonno/sonno.css";
import "@/components/strumenti-salute/strumenti.css";
import "@/components/stress/stress.css";
import "@/components/screening/screening.css";
import "@/components/genitore/genitore.css";
import "./esami.css";

/**
 * Le pagine della sezione «Esami di base» (14/12/2026, sesta «sezione più debole»): stessa veste di sonno, stress,
 * movimento, screening e Segui un genitore, colore «es» (quello del passo 2). Gli strumenti stanno dentro la pagina,
 * dopo la sezione che li introduce; i disegni dopo la sezione indicata.
 */

const TIPO: Record<EsamiPagina["tipo"], string> = { problema: "La situazione", spiegazione: "Per capire" };

export function BricioleEsami({ ultima }: { ultima: string }) {
  return (
    <nav aria-label="Sei qui">
      <p className="ht-crumb">
        <Link prefetch={false} href="/">Home</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/prevenzione">Prevenzione</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/prevenzione/esami-di-base">Esami di base</Link> <span aria-hidden>/</span>{" "}
        <span>{ultima}</span>
      </p>
    </nav>
  );
}

export function FineEsami() {
  return (
    <section className="ht-sec ht-end" aria-label="Da qui">
      <div className="ht-wrap">
        <div className="ht-azioni">
          <Link prefetch={false} href="/prevenzione/esami-di-base#i-tuoi-esami" className="ht-btn">
            I tuoi esami di base <Ic id="go" className="ht-ic" />
          </Link>
          <Link prefetch={false} href="/prevenzione/esami-di-base#porte" className="ht-btn ht-btn-line">
            Tutta la sezione
          </Link>
          <Link prefetch={false} href="/lettura-referti" className="ht-btn ht-btn-line">
            Ho già un referto
          </Link>
        </div>
        <p className="ht-112">Per un’emergenza chiama il 112. Di notte e nei festivi c’è la guardia medica pubblica, gratuita: il 116117 in Lombardia e in molte regioni, altrove il numero della tua ASL.</p>
      </div>
    </section>
  );
}

/** Le porte, nell'hub. La sesta porta porta a Segui un genitore. */
export function EsamiPorte() {
  return (
    <section className="ht-sec ml-sec sn ge" id="porte" aria-labelledby="porte-t">
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Da dove parti?</p>
          <h2 id="porte-t" className="ml-h2">
            Qual è la tua situazione?
          </h2>
          <p className="ml-p">Ogni pagina dice quali esami si chiedono più spesso in quella situazione e che cosa chiedere al medico.</p>
        </div>
        <ul className="sn-porte-l">
          {ESAMI_PROBLEMI.map((p) => (
            <li key={p.slug}>
              <Link prefetch={false} href={esamiHref(p.slug)} className="sn-porta" data-testid={`porta-${p.slug}`}>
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
          <li>
            <Link prefetch={false} href="/famiglia/segui-un-genitore" className="sn-porta" data-testid="porta-genitore">
              <span className="sn-porta-ico" aria-hidden="true">
                <Ic id="ge-genitore" />
              </span>
              <span className="sn-porta-t">«Sono esami per un genitore»</span>
              <span className="sn-porta-go" aria-hidden="true">
                <Ic id="go" />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

/** La scheda di ogni esame (punto 4), nell'hub: una riga per esame, si apre toccando. */
export function EsamiSchede() {
  const gruppi = [
    { id: "base", t: "Gli esami di base", d: "Quelli da cui molti medici partono in un controllo generale da adulti." },
    { id: "su-indicazione", t: "Su indicazione del medico", d: "Si aggiungono quando c'è un motivo: l'età, la famiglia, un disturbo, una cura." },
  ] as const;
  return (
    <section className="ht-sec ml-sec sn ge" id="schede" aria-labelledby="schede-t">
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Ogni esame, spiegato bene</p>
          <h2 id="schede-t" className="ml-h2">
            La scheda di ogni esame
          </h2>
          <p className="ml-p">Che cosa misura, perché si chiede, se serve il digiuno, che cosa lo può falsare, ogni quanto di solito e quanto costa senza ricetta. I valori stanno nelle guide.</p>
        </div>
        {gruppi.map((g) => (
          <div key={g.id} className="ea-sch-gr">
            <p className="ea-sch-gt">{g.t}</p>
            <p className="ml-p">{g.d}</p>
            <ul className="ea-sch-l">
              {SCHEDE_ESAMI.filter((s) => s.gruppo === g.id).map((s) => (
                <li key={s.id}>
                  <details className="ea-sch" data-testid={`scheda-${s.id}`}>
                    <summary>
                      <span className="ea-tappo" style={{ background: TAPPI[s.tappo].colore }} aria-hidden="true" />
                      <span className="ea-sch-n">{s.nome}</span>
                      <span className={`ea-dig ea-dig-${s.digiuno}`}>{DIGIUNO_TESTO[s.digiuno]}</span>
                    </summary>
                    <dl>
                      <dt>Che cosa misura</dt>
                      <dd>{s.misura}</dd>
                      <dt>Perché si chiede</dt>
                      <dd>{s.perche}</dd>
                      <dt>Che cosa lo può falsare</dt>
                      <dd>
                        <ul>
                          {s.falsano.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      </dd>
                      <dt>Ogni quanto, di solito</dt>
                      <dd>{s.ogniQuanto}</dd>
                      <dt>Senza ricetta</dt>
                      <dd>
                        {s.prezzo} <small>(indicativo, {PREZZI_AGGIORNATI})</small>
                      </dd>
                      <dt>Il prelievo</dt>
                      <dd>{TAPPI[s.tappo].nome}, di solito</dd>
                    </dl>
                    <Link prefetch={false} href={s.guida} className="ss-link">
                      La guida completa, con i valori <Ic id="go" className="ht-ic" />
                    </Link>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Gli strumenti, nell'hub. */
export function EsamiStrumenti() {
  return (
    <section className="ht-sec ml-sec sn ge" id="strumenti" aria-labelledby="strumenti-t">
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Gratis · restano sul tuo telefono</p>
          <h2 id="strumenti-t" className="ml-h2">
            Tre strumenti, già pronti
          </h2>
        </div>
        <ul className="ge-strum">
          {ESAMI_STRUMENTI_ELENCO.map((s) => (
            <li key={s.id}>
              <Link prefetch={false} href={s.href} className="ge-strum-a" data-testid={`strumento-link-${s.id}`}>
                <span className="ge-strum-ico" aria-hidden="true">
                  <Ic id={s.ico} />
                </span>
                <span className="ge-strum-t">{s.t}</span>
                <span className="ge-strum-d">{s.d}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Le pagine per capire, nell'hub. */
export function EsamiCapire() {
  return (
    <section className="ht-sec ml-sec sn ge" id="per-capire" aria-labelledby="per-capire-t">
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Per capire</p>
          <h2 id="per-capire-t" className="ml-h2">
            Prima, durante, dopo
          </h2>
        </div>
        <ul className="sn-capire">
          {ESAMI_SPIEGAZIONI.map((p) => (
            <li key={p.slug}>
              <Link prefetch={false} href={esamiHref(p.slug)} className="sn-capire-a" data-testid={`capire-${p.slug}`}>
                <span className="sn-capire-ico" aria-hidden="true">
                  <Ic id={p.icona} />
                </span>
                <span>
                  <span className="sn-capire-t">{p.porta}</span>
                  <span className="sn-capire-d">{p.riga}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EsamiPaginaView({ p }: { p: EsamiPagina }) {
  const dopoStrumento = p.strumento ? (p.strumento.dopo ?? p.sezioni[0].id) : null;
  const dopoDisegno = p.disegno?.dopo ?? null;
  const indice = [
    ...p.sezioni.map((s) => ({ id: s.id, label: s.titolo.length > 34 ? s.kicker : s.titolo })),
    ...(p.quandoChiamare ? [{ id: "quando-chiamare", label: "Quando chiamare" }] : []),
    { id: "domande", label: "Domande per il medico" },
    { id: "fonti", label: "Fonti" },
  ];
  return (
    <div className="ht ht-es ml sn ge ea" data-esami={p.slug}>
      <HomeSimboli />
      <DiariSimboli />
      <MalattieSimboli />
      <EsamiSimboli />

      <section className="ht-hero ml-hero" aria-labelledby="ht-titolo">
        <Ic id={p.icona} className="ht-art" />
        <div className="ht-wrap">
          <BricioleEsami ultima={p.porta} />
          <div className="ht-hero-g">
            <span className="ht-ico" aria-hidden="true">
              <Ic id={p.icona} />
            </span>
            <div>
              <p className="ht-kicker">
                Esami di base · {TIPO[p.tipo]}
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

      {p.sezioni.map((s) => (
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
              {s.id === dopoDisegno && p.disegno ? <div className="ge-disegno">{p.disegno.id === "provette" ? <Provette /> : p.disegno.id === "viaggio" ? <ViaggioCampione /> : <FalsiAllarmi />}</div> : null}
              {s.id === dopoStrumento && p.strumento ? <StrumentoEsami id={p.strumento.id} /> : null}
            </div>
          </section>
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
              <Link prefetch={false} href="/strumenti/preparati-alla-visita" className="ht-btn">
                Preparati alla visita <Ic id="go" className="ht-ic" />
              </Link>
              <Link prefetch={false} href="/prevenzione/esami-di-base#i-tuoi-esami" className="ht-btn ht-btn-line">
                Il foglio per il medico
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
            <p className="ht-kicker">Nella sezione Esami di base</p>
            <h2 id="correlate-t">Da leggere dopo</h2>
          </div>
          <ul className="ml-correlate">
            {p.correlate.map((s) => {
              const c = getEsamiPagina(s)!;
              return (
                <li key={s} className="ht-es">
                  <Link prefetch={false} href={esamiHref(c.slug)} className="ml-area">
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
        regole="Questa pagina spiega e non prescrive: quali esami fare, e ogni quanto, lo decide il tuo medico. Niente valori «giusti»: conta l'intervallo stampato dal laboratorio. Prezzi e regole del ticket sono indicativi e datati: chiedi al laboratorio e alla tua ASL."
      />
      <FineEsami />
    </div>
  );
}
