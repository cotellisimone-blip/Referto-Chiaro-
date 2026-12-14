import type { ReactNode } from "react";
import Link from "next/link";
import { IndiceAgganciato } from "@/components/malattie/indice-agganciato";
import { HomeSimboli, Ic } from "@/components/home-b/simboli";
import { DiariSimboli } from "@/components/diari/disegni";
import { MalattieSimboli } from "@/components/malattie/simboli";
import { BloccoView, Fiducia, Fonti } from "@/components/sonno/pagina";
import { Questionario } from "@/components/sonno/questionario";
import { CHIAVE_RISULTATI_MOVIMENTO } from "@/domain/sonno/autovalutazione";
import {
  AUTOVALUTAZIONI_MOVIMENTO,
  MOVIMENTO_CONDIZIONI,
  MOVIMENTO_PERCORSO,
  MOVIMENTO_PROBLEMI,
  MOVIMENTO_SPIEGAZIONI,
  getMovimentoAutovalutazione,
  getMovimentoPagina,
  movimentoHref,
  type MovimentoAutovalutazione,
  type MovimentoPagina,
} from "@/content/movimento";
import { MovimentoSimboli } from "./simboli";
import { SchedeEsercizi } from "./esercizi";
import "@/components/temi/temi.css";
import "@/components/diari/diari.css";
import "@/components/malattie/malattie.css";
import "@/components/sonno/sonno.css";
import "@/components/strumenti-salute/strumenti.css";
import "@/components/stress/stress.css";
import "./movimento.css";

/**
 * Le pagine della sezione movimento (12/12/2026, «sezione più debole»): stessa veste delle pagine di sonno e stress,
 * colore «mo» (lo stesso della tessera Movimento). Le pagine con esercizi li mostrano disegnati dopo le sezioni.
 */

const TIPO: Record<MovimentoPagina["tipo"], string> = { problema: "Da dove parti", condizione: "Movimento con…", spiegazione: "Per capire", percorso: "Il percorso" };

export function BricioleMovimento({ ultima }: { ultima: string }) {
  return (
    <nav aria-label="Sei qui">
      <p className="ht-crumb">
        <Link prefetch={false} href="/">Home</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/prenditi-cura-di-te">Prenditi cura di te</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/prenditi-cura-di-te/movimento">Movimento</Link> <span aria-hidden>/</span>{" "}
        <span>{ultima}</span>
      </p>
    </nav>
  );
}

export function FineMovimento() {
  return (
    <section className="ht-sec ht-end" aria-label="Da qui">
      <div className="ht-wrap">
        <div className="ht-azioni">
          <Link prefetch={false} href="/prenditi-cura-di-te/movimento/percorso-otto-settimane" className="ht-btn">
            Il percorso di otto settimane <Ic id="go" className="ht-ic" />
          </Link>
          <Link prefetch={false} href="/prenditi-cura-di-te/movimento#movimento-porte" className="ht-btn ht-btn-line">
            Tutta la sezione movimento
          </Link>
          <Link prefetch={false} href="/area-personale/diari/movimento" className="ht-btn ht-btn-line">
            Diario del movimento
          </Link>
        </div>
        <p className="ht-112">Se durante lo sforzo senti dolore al petto che non passa con il riposo, fermati e chiama il 112. Di notte e nei festivi c’è la guardia medica, gratuita: il 116117 in Lombardia e in molte regioni, altrove il numero della tua ASL.</p>
      </div>
    </section>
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

/** Le porte della sezione (punto 1), nell'hub /prenditi-cura-di-te/movimento. */
export function MovimentoPorte() {
  return (
    <section className="ht-sec ml-sec sn mo sn-porte" id="movimento-porte" aria-labelledby="movimento-porte-t">
      <MovimentoSimboli />
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Da dove parti?</p>
          <h2 id="movimento-porte-t" className="ml-h2">
            Qual è la tua situazione?
          </h2>
          <p className="ml-p">Scegli quella che ti somiglia di più. Ogni pagina dice da dove cominciare, che cosa aiuta e quando parlarne prima con il medico.</p>
        </div>
        <ul className="sn-porte-l">
          {MOVIMENTO_PROBLEMI.map((p) => (
            <li key={p.slug}>
              <Link prefetch={false} href={movimentoHref(p.slug)} className="sn-porta" data-testid={`porta-${p.slug}`}>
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

        <Link prefetch={false} href={movimentoHref(MOVIMENTO_PERCORSO.slug)} className="sn-percorso" data-testid="porta-percorso">
          <span className="sn-percorso-k ht-kicker">Gratis · Otto settimane · Tre livelli</span>
          <span className="sn-percorso-t">{MOVIMENTO_PERCORSO.porta}</span>
          <span className="sn-percorso-passi" aria-hidden="true">
            <span>
              <b>1</b> Da dove parti
            </span>
            <span>
              <b>2</b> Tre sedute a settimana e il diario
            </span>
            <span>
              <b>3</b> Foglio per il medico
            </span>
          </span>
          <span className="sn-percorso-d">{MOVIMENTO_PERCORSO.riga}</span>
          <span className="ht-voce-go">
            Comincia <Ic id="go" className="ht-ic" />
          </span>
        </Link>

        <div className="mo-con" id="movimento-con">
          <p className="sn-porte-sub">Movimento con…</p>
          <ul className="mo-con-l">
            {MOVIMENTO_CONDIZIONI.map((p) => (
              <li key={p.slug}>
                <Link prefetch={false} href={movimentoHref(p.slug)} className="mo-con-a" data-testid={`con-${p.slug}`}>
                  <span className="sn-capire-ico" aria-hidden="true">
                    <Ic id={p.icona} />
                  </span>
                  <span className="mo-con-t">{p.porta}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="sn-porte-due">
          <div>
            <p className="sn-porte-sub">Per capire</p>
            <ElencoCapire voci={MOVIMENTO_SPIEGAZIONI.map((p) => ({ href: movimentoHref(p.slug), ico: p.icona, t: p.porta, d: p.riga }))} />
          </div>
          <div>
            <p className="sn-porte-sub">Autovalutazioni · due minuti</p>
            <ElencoCapire
              voci={AUTOVALUTAZIONI_MOVIMENTO.map((a) => ({
                href: movimentoHref(a.slug),
                ico: "mo-test",
                t: a.porta,
                d: `${a.domande.length} domande scritte da noi, con le fonti. Non è una diagnosi; le risposte restano sul tuo telefono.`,
              }))}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Una autovalutazione della sezione movimento: le risposte restano sul telefono, con la loro chiave. */
export function MovimentoAutovalutazioneView({ a }: { a: MovimentoAutovalutazione }) {
  return (
    <div className="ht ht-mo ml sn mo" data-movimento={a.slug}>
      <HomeSimboli />
      <DiariSimboli />
      <MalattieSimboli />
      <MovimentoSimboli />
      <section className="ht-hero ml-hero" aria-labelledby="ht-titolo">
        <Ic id="mo-test" className="ht-art" />
        <div className="ht-wrap">
          <BricioleMovimento ultima={a.porta} />
          <div className="ht-hero-g">
            <span className="ht-ico" aria-hidden="true">
              <Ic id="mo-test" />
            </span>
            <div>
              <p className="ht-kicker">
                Movimento · Autovalutazione
                <span className="ht-stato">Bozza</span>
              </p>
              <h1 id="ht-titolo">
                {a.titolo} <em><span>{a.em}</span></em>
              </h1>
              <p className="ht-lead">{a.intro}</p>
            </div>
          </div>
          <div className="sn-ispirazione">
            <p className="sn-ispirazione-t">Domande scritte da noi</p>
            <p>
              <b>Ispirate a:</b> {a.ispirazione.nome}.
            </p>
            <p>{a.ispirazione.nota}</p>
          </div>
          <Fiducia aggiornato={a.aggiornato} fonti={a.fonti.length} />
        </div>
      </section>

      <section className="ht-sec ml-sec" id="domande" aria-labelledby="st-q-t">
        <div className="ht-wrap">
          <div className="ml-col sn-col">
            <p className="ht-kicker">{a.periodo}</p>
            <h2 id="st-q-t" className="ml-h2">
              Le domande
            </h2>
            <Questionario
              a={a as never}
              chiave={CHIAVE_RISULTATI_MOVIMENTO}
              diario={a.slug === "autovalutazione-da-dove-parti" ? { href: "/prenditi-cura-di-te/movimento/percorso-otto-settimane#passo-2", label: "Comincia il percorso di otto settimane dal livello proposto", dove: "nel percorso e nel diario del movimento" } : { href: "/prenditi-cura-di-te/movimento/equilibrio-e-cadute#esercizi-disegnati", label: "Gli esercizi di equilibrio, disegnati", dove: "nel diario del movimento" }}
            />
          </div>
        </div>
      </section>

      <Fonti
        fonti={a.fonti}
        aggiornato={a.aggiornato}
        regole="Le domande sono nostre e non sono validate: orientano e aiutano a parlarne, non fanno diagnosi né sostituiscono la valutazione del medico."
      />
      <FineMovimento />
    </div>
  );
}

export function MovimentoPaginaView({ p, dopoSezione = {} }: { p: MovimentoPagina; dopoSezione?: Record<string, ReactNode> }) {
  const av = p.autovalutazione ? getMovimentoAutovalutazione(p.autovalutazione) : null;
  const indice = [
    ...p.sezioni.map((s) => ({ id: s.id, label: s.titolo.length > 34 ? s.kicker : s.titolo })),
    ...(p.quandoChiamare ? [{ id: "quando-chiamare", label: "Quando chiamare" }] : []),
    { id: "domande", label: "Domande per il medico" },
    { id: "fonti", label: "Fonti" },
  ];
  return (
    <div className="ht ht-mo ml sn mo" data-movimento={p.slug}>
      <HomeSimboli />
      <DiariSimboli />
      <MalattieSimboli />
      <MovimentoSimboli />

      <section className="ht-hero ml-hero" aria-labelledby="ht-titolo">
        <Ic id={p.icona} className="ht-art" />
        <div className="ht-wrap">
          <BricioleMovimento ultima={p.porta} />
          <div className="ht-hero-g">
            <span className="ht-ico" aria-hidden="true">
              <Ic id={p.icona} />
            </span>
            <div>
              <p className="ht-kicker">
                Movimento · {TIPO[p.tipo]}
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
        <section key={s.id} className="ht-sec ml-sec" id={s.id} aria-labelledby={`${s.id}-t`}>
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
            {dopoSezione[s.id] ?? null}
            {i === 0 && av ? (
              <Link prefetch={false} href={`${movimentoHref(av.slug)}#domande`} className="sn-av-invito" data-testid="invito-autovalutazione">
                <span className="sn-av-invito-ico" aria-hidden="true">
                  <Ic id="mo-test" />
                </span>
                <span className="sn-av-invito-txt">
                  <span className="ht-kicker">Due minuti · Gratis · Resta sul tuo telefono</span>
                  <span className="sn-av-invito-t">Autovalutazione: {av.porta.toLowerCase()}</span>
                  <span className="sn-av-invito-d">{av.domande.length} domande scritte da noi, con le fonti. Non è una diagnosi: ti aiuta a raccontarlo al medico.</span>
                </span>
                <span className="ht-btn sn-av-invito-btn">
                  Comincia <Ic id="go" className="ht-ic" />
                </span>
              </Link>
            ) : null}
          </div>
        </section>
      ))}

      {p.esercizi ? <SchedeEsercizi ids={p.esercizi} /> : null}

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
              <Link prefetch={false} href="/prenditi-cura-di-te/movimento/prima-di-cominciare#foglio" className="ht-btn">
                Il foglio da stampare <Ic id="go" className="ht-ic" />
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
            <p className="ht-kicker">Nella sezione movimento</p>
            <h2 id="correlate-t">Da leggere dopo</h2>
          </div>
          <ul className="ml-correlate">
            {p.correlate.map((s) => {
              const c = getMovimentoPagina(s)!;
              return (
                <li key={s} className="ht-mo">
                  <Link prefetch={false} href={movimentoHref(c.slug)} className="ml-area">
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
        regole="Questa pagina spiega e non fa diagnosi; non è una scheda di allenamento né una cura. Il quanto e il come, con una malattia, li decide il tuo medico o il fisioterapista."
      />
      <FineMovimento />
    </div>
  );
}
