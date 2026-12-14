import { Fragment } from "react";
import Link from "next/link";
import { IndiceAgganciato } from "@/components/malattie/indice-agganciato";
import { HomeSimboli, Ic } from "@/components/home-b/simboli";
import { DiariSimboli } from "@/components/diari/disegni";
import { MalattieSimboli } from "@/components/malattie/simboli";
import { BloccoView, Fiducia, Fonti } from "@/components/sonno/pagina";
import { GENITORE_PROBLEMI, GENITORE_SPIEGAZIONI, GENITORE_STRUMENTI_ELENCO, genitoreHref, getGenitorePagina, type GenitorePagina } from "@/content/genitore";
import { GenitoreSimboli } from "./simboli";
import { BustaPS, CasaSicura } from "./disegni";
import { StrumentoGenitore } from "./strumenti";
import "@/components/temi/temi.css";
import "@/components/diari/diari.css";
import "@/components/malattie/malattie.css";
import "@/components/sonno/sonno.css";
import "@/components/strumenti-salute/strumenti.css";
import "@/components/stress/stress.css";
import "@/components/screening/screening.css";
import "./genitore.css";

/**
 * Le pagine della sezione «Segui un genitore» (12/12/2026, quinta «sezione più debole»): stessa veste di sonno, stress,
 * movimento e screening, colore «vi» (lo stesso di «Vicino a te / nel tempo»). Gli strumenti stanno dentro la pagina,
 * dopo la sezione che li introduce; i disegni dopo la sezione indicata.
 */

const TIPO: Record<GenitorePagina["tipo"], string> = { problema: "La situazione", spiegazione: "Per capire" };

export function BricioleGenitore({ ultima }: { ultima: string }) {
  return (
    <nav aria-label="Sei qui">
      <p className="ht-crumb">
        <Link prefetch={false} href="/">Home</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/famiglia">Famiglia</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/famiglia/segui-un-genitore">Segui un genitore</Link> <span aria-hidden>/</span>{" "}
        <span>{ultima}</span>
      </p>
    </nav>
  );
}

export function FineGenitore() {
  return (
    <section className="ht-sec ht-end" aria-label="Da qui">
      <div className="ht-wrap">
        <div className="ht-azioni">
          <Link prefetch={false} href="/famiglia/segui-un-genitore#strumenti" className="ht-btn">
            Gli strumenti <Ic id="go" className="ht-ic" />
          </Link>
          <Link prefetch={false} href="/famiglia/segui-un-genitore#porte" className="ht-btn ht-btn-line">
            Tutta la sezione
          </Link>
          <Link prefetch={false} href="/famiglia" className="ht-btn ht-btn-line">
            Il piano Famiglia
          </Link>
        </div>
        <p className="ht-112">Per un malore improvviso e grave chiama il 112, anche se sei lontano: dai l’indirizzo del genitore. Di notte e nei festivi c’è la guardia medica, gratuita: il 116117 in Lombardia e in molte regioni.</p>
      </div>
    </section>
  );
}

/** Le sette porte, nell'hub. */
export function GenitorePorte() {
  return (
    <section className="ht-sec ml-sec sn ge sn-porte" id="porte" aria-labelledby="porte-t">
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Da dove parti?</p>
          <h2 id="porte-t" className="ml-h2">
            Che cosa sta succedendo?
          </h2>
          <p className="ml-p">Scegli la situazione che vi somiglia: ogni pagina dice che cosa guardare, che cosa preparare e a chi chiedere.</p>
        </div>
        <ul className="sn-porte-l">
          {GENITORE_PROBLEMI.map((p) => (
            <li key={p.slug}>
              <Link prefetch={false} href={genitoreHref(p.slug)} className="sn-porta" data-testid={`porta-${p.slug}`}>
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

/** I sei strumenti, nell'hub. */
export function GenitoreStrumenti() {
  return (
    <section className="ht-sec ml-sec sn ge" id="strumenti" aria-labelledby="strumenti-t">
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Gratis · restano sul tuo telefono</p>
          <h2 id="strumenti-t" className="ml-h2">
            Sei strumenti, già pronti
          </h2>
          <p className="ml-p">Si usano anche senza account. Quelli da stampare vengono in una pagina sola.</p>
        </div>
        <ul className="ge-strum">
          {GENITORE_STRUMENTI_ELENCO.map((s) => (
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
export function GenitoreCapire() {
  return (
    <section className="ht-sec ml-sec sn ge" id="per-capire" aria-labelledby="per-capire-t">
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Per capire</p>
          <h2 id="per-capire-t" className="ml-h2">
            Carte, aiuti, casa, emergenze
          </h2>
        </div>
        <ul className="sn-capire">
          {GENITORE_SPIEGAZIONI.map((p) => (
            <li key={p.slug}>
              <Link prefetch={false} href={genitoreHref(p.slug)} className="sn-capire-a" data-testid={`capire-${p.slug}`}>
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

export function GenitorePaginaView({ p }: { p: GenitorePagina }) {
  const dopoStrumento = p.strumento ? (p.strumento.dopo ?? p.sezioni[0].id) : null;
  const dopoDisegno = p.disegno?.dopo ?? null;
  const indice = [
    ...p.sezioni.map((s) => ({ id: s.id, label: s.titolo.length > 34 ? s.kicker : s.titolo })),
    ...(p.quandoChiamare ? [{ id: "quando-chiamare", label: "Quando chiamare" }] : []),
    { id: "domande", label: "Domande per il medico" },
    { id: "fonti", label: "Fonti" },
  ];
  return (
    <div className="ht ht-vi ml sn ge" data-genitore={p.slug}>
      <HomeSimboli />
      <DiariSimboli />
      <MalattieSimboli />
      <GenitoreSimboli />

      <section className="ht-hero ml-hero" aria-labelledby="ht-titolo">
        <Ic id={p.icona} className="ht-art" />
        <div className="ht-wrap">
          <BricioleGenitore ultima={p.porta} />
          <div className="ht-hero-g">
            <span className="ht-ico" aria-hidden="true">
              <Ic id={p.icona} />
            </span>
            <div>
              <p className="ht-kicker">
                Segui un genitore · {TIPO[p.tipo]}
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
              {s.id === dopoDisegno && p.disegno ? <div className="ge-disegno">{p.disegno.id === "casa" ? <CasaSicura /> : <BustaPS />}</div> : null}
              {s.id === dopoStrumento && p.strumento ? <StrumentoGenitore id={p.strumento.id} /> : null}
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
                <p className="ml-guardia">Di notte e nei festivi c’è la guardia medica, gratuita: il 116117 in Lombardia e in molte regioni, altrove il numero della ASL del genitore.</p>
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
              <Link prefetch={false} href="/famiglia/segui-un-genitore/prende-molte-medicine#strumento" className="ht-btn ht-btn-line">
                Il foglio delle medicine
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
            <p className="ht-kicker">Nella sezione Segui un genitore</p>
            <h2 id="correlate-t">Da leggere dopo</h2>
          </div>
          <ul className="ml-correlate">
            {p.correlate.map((s) => {
              const c = getGenitorePagina(s)!;
              return (
                <li key={s} className="ht-vi">
                  <Link prefetch={false} href={genitoreHref(c.slug)} className="ml-area">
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
        regole="Questa pagina spiega e non fa diagnosi: non dice che cosa ha il genitore e non consiglia di cambiare medicine. Regole, requisiti e importi li decidono INPS, ASL, Comune e giudice: chiedi a loro o a un patronato per il vostro caso."
      />
      <FineGenitore />
    </div>
  );
}
