import type { ReactNode } from "react";
import Link from "next/link";
import { IndiceAgganciato } from "@/components/malattie/indice-agganciato";
import { HomeSimboli, Ic } from "@/components/home-b/simboli";
import { DiariSimboli } from "@/components/diari/disegni";
import { MalattieSimboli } from "@/components/malattie/simboli";
import { BloccoView, Fiducia, Fonti } from "@/components/sonno/pagina";
import { Questionario } from "@/components/sonno/questionario";
import { CHIAVE_RISULTATI_STRESS } from "@/domain/sonno/autovalutazione";
import {
  AUTOVALUTAZIONI_STRESS,
  STRESS_PERCORSO,
  STRESS_PROBLEMI,
  STRESS_SPIEGAZIONI,
  getStressAutovalutazione,
  getStressPagina,
  stressHref,
  type StressAutovalutazione,
  type StressPagina,
} from "@/content/stress";
import { StressSimboli } from "./simboli";
import "@/components/temi/temi.css";
import "@/components/diari/diari.css";
import "@/components/malattie/malattie.css";
import "@/components/sonno/sonno.css";
import "@/components/strumenti-salute/strumenti.css";
import "./stress.css";

/**
 * Le pagine della sezione stress (11/12/2026, «sezione più debole»): stessa veste delle pagine del sonno, colore «st»
 * (lo stesso della tessera Stress). In cima a ogni pagina il pulsante «Ho bisogno di aiuto adesso».
 */

const TIPO: Record<StressPagina["tipo"], string> = { problema: "Da dove parti", spiegazione: "Per capire", percorso: "Il percorso" };

export function BricioleStress({ ultima }: { ultima: string }) {
  return (
    <nav aria-label="Sei qui">
      <p className="ht-crumb">
        <Link prefetch={false} href="/">Home</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/prenditi-cura-di-te">Prenditi cura di te</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/prenditi-cura-di-te/stress">Stress</Link> <span aria-hidden>/</span>{" "}
        <span>{ultima}</span>
      </p>
    </nav>
  );
}

/** Il pulsante rosso in cima: porta ai numeri (nell'hub è l'ancora #aiuto, altrove la stessa ancora dell'hub). */
export function AiutoSubito({ href = "/prenditi-cura-di-te/stress#aiuto" }: { href?: string }) {
  return (
    <p className="st-cima">
      <a href={href} className="st-sos-btn" data-testid="aiuto-adesso">
        <Ic id="st-telefono" /> Ho bisogno di aiuto adesso
      </a>
    </p>
  );
}

/** Chi chiamare: il riquadro completo (punto 14). Il numero di Telefono Amico rimanda al sito, che ha numero e orari aggiornati. */
export function AiutoBox() {
  return (
    <div className="st-aiuto">
      <div className="st-aiuto-sos" role="note">
        <p className="st-aiuto-h">Se pensi di farti del male, o sei in pericolo adesso</p>
        <p>Chiama il 112, o fatti accompagnare al pronto soccorso. Non sei di disturbo: è il loro lavoro.</p>
        <div className="st-aiuto-num">
          <a className="st-tel st-tel-sos" href="tel:112">
            <Ic id="st-telefono" /> Chiama il 112
          </a>
          <a className="st-tel" href="tel:116117">
            <Ic id="st-telefono" /> Guardia medica 116117
          </a>
        </div>
        <p className="ss-nota">Il 116117 è la guardia medica di notte e nei festivi, gratuita, in Lombardia e in molte regioni; altrove c’è il numero della tua ASL.</p>
      </div>
      <ul className="st-aiuto-l">
        <li>
          <p className="st-aiuto-k">Per parlare con qualcuno</p>
          <p className="st-aiuto-t">Telefono Amico Italia</p>
          <p className="st-aiuto-d">
            Ascolto per telefono e in chat, anonimo. Numero e orari aggiornati sono sul <a href="https://www.telefonoamico.it" rel="noopener noreferrer" target="_blank">sito di Telefono Amico</a>.
          </p>
        </li>
        <li>
          <p className="st-aiuto-k">Il primo passo</p>
          <p className="st-aiuto-t">Il tuo medico di famiglia</p>
          <p className="st-aiuto-d">Ascolta, esclude cause del corpo (tiroide, anemia, farmaci) e può indirizzarti allo psicologo o al servizio pubblico. Porta il foglio del diario.</p>
        </li>
        <li>
          <p className="st-aiuto-k">Servizio pubblico</p>
          <p className="st-aiuto-t">Centro di salute mentale e consultorio</p>
          <p className="st-aiuto-d">
            Ogni ASL ha un Centro di salute mentale; i consultori familiari offrono colloqui con lo psicologo. <Link prefetch={false} href={stressHref("quando-chiedere-aiuto")}>Come funziona, passo per passo</Link>.
          </p>
        </li>
        <li>
          <p className="st-aiuto-k">Un aiuto per pagare</p>
          <p className="st-aiuto-t">Bonus psicologo (INPS)</p>
          <p className="st-aiuto-d">
            Un contributo per le sedute, secondo l’ISEE, solo quando il bando è aperto: controlla sul <a href="https://www.inps.it" rel="noopener noreferrer" target="_blank">sito dell’INPS</a>.
          </p>
        </li>
      </ul>
    </div>
  );
}

export function FineStress() {
  return (
    <section className="ht-sec ht-end" aria-label="Da qui">
      <div className="ht-wrap">
        <div className="ht-azioni">
          <Link prefetch={false} href="/prenditi-cura-di-te/stress/percorso-due-settimane" className="ht-btn">
            Il percorso di due settimane <Ic id="go" className="ht-ic" />
          </Link>
          <Link prefetch={false} href="/prenditi-cura-di-te/stress#stress-porte" className="ht-btn ht-btn-line">
            Tutta la sezione stress
          </Link>
          <Link prefetch={false} href="/area-personale/diari/stress" className="ht-btn ht-btn-line">
            Diario dello stress
          </Link>
        </div>
        <p className="ht-112">Se sei in pericolo o pensi di farti del male, chiama il 112. Di notte e nei festivi c’è la guardia medica pubblica, gratuita: il 116117 in Lombardia e in molte regioni, altrove il numero della tua ASL.</p>
      </div>
    </section>
  );
}

/** Le porte della sezione (punto 5), nell'hub /prenditi-cura-di-te/stress. */
export function StressPorte() {
  return (
    <section className="ht-sec ml-sec sn st sn-porte" id="stress-porte" aria-labelledby="stress-porte-t">
      <StressSimboli />
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Da dove parti?</p>
          <h2 id="stress-porte-t" className="ml-h2">
            Che cosa ti pesa, in questi giorni?
          </h2>
          <p className="ml-p">Scegli quello che somiglia di più alle tue giornate. Ogni pagina spiega che cosa succede, che cosa aiuta e quando parlarne con qualcuno.</p>
        </div>
        <ul className="sn-porte-l">
          {STRESS_PROBLEMI.map((p) => (
            <li key={p.slug}>
              <Link prefetch={false} href={stressHref(p.slug)} className="sn-porta" data-testid={`porta-${p.slug}`}>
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

        <Link prefetch={false} href={stressHref(STRESS_PERCORSO.slug)} className="sn-percorso" data-testid="porta-percorso">
          <span className="sn-percorso-k ht-kicker">Gratis · Due settimane · «Rallentare»</span>
          <span className="sn-percorso-t">{STRESS_PERCORSO.porta}</span>
          <span className="sn-percorso-passi" aria-hidden="true">
            <span>
              <b>1</b> Autovalutazione
            </span>
            <span>
              <b>2</b> Un gesto e il diario, ogni sera
            </span>
            <span>
              <b>3</b> Foglio per il medico
            </span>
          </span>
          <span className="sn-percorso-d">{STRESS_PERCORSO.riga}</span>
          <span className="ht-voce-go">
            Comincia <Ic id="go" className="ht-ic" />
          </span>
        </Link>

        <div className="sn-porte-due">
          <div>
            <p className="sn-porte-sub">Per capire</p>
            <ul className="sn-capire">
              {STRESS_SPIEGAZIONI.map((p) => (
                <li key={p.slug}>
                  <Link prefetch={false} href={stressHref(p.slug)} className="sn-capire-a">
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
          <div>
            <p className="sn-porte-sub">Autovalutazioni · due minuti</p>
            <ul className="sn-capire">
              {AUTOVALUTAZIONI_STRESS.map((a) => (
                <li key={a.slug}>
                  <Link prefetch={false} href={stressHref(a.slug)} className="sn-capire-a">
                    <span className="sn-capire-ico" aria-hidden="true">
                      <Ic id="st-test" />
                    </span>
                    <span>
                      <span className="sn-capire-t">{a.porta}</span>
                      <span className="sn-capire-d">{a.domande.length} domande scritte da noi, con le fonti. Non è una diagnosi; le risposte restano sul tuo telefono.</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Una autovalutazione della sezione stress: le risposte restano sul telefono, con la loro chiave. */
export function StressAutovalutazioneView({ a }: { a: StressAutovalutazione }) {
  return (
    <div className="ht ht-st ml sn st" data-stress={a.slug}>
      <HomeSimboli />
      <DiariSimboli />
      <MalattieSimboli />
      <StressSimboli />
      <section className="ht-hero ml-hero" aria-labelledby="ht-titolo">
        <Ic id="st-test" className="ht-art" />
        <div className="ht-wrap">
          <BricioleStress ultima={a.porta} />
          <AiutoSubito />
          <div className="ht-hero-g">
            <span className="ht-ico" aria-hidden="true">
              <Ic id="st-test" />
            </span>
            <div>
              <p className="ht-kicker">
                Stress · Autovalutazione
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
              chiave={CHIAVE_RISULTATI_STRESS}
              diario={{ href: "/area-personale/diari/stress", label: "Stasera apri il diario dello stress: un minuto", dove: "nel diario dello stress" }}
            />
          </div>
        </div>
      </section>

      <Fonti
        fonti={a.fonti}
        aggiornato={a.aggiornato}
        regole="Le domande sono nostre e non sono validate: orientano e aiutano a parlarne, non fanno diagnosi né sostituiscono i questionari usati da medici e psicologi."
      />
      <FineStress />
    </div>
  );
}

export function StressPaginaView({ p, dopoSezione = {} }: { p: StressPagina; dopoSezione?: Record<string, ReactNode> }) {
  const av = p.autovalutazione ? getStressAutovalutazione(p.autovalutazione) : null;
  const indice = [
    ...p.sezioni.map((s) => ({ id: s.id, label: s.titolo.length > 34 ? s.kicker : s.titolo })),
    ...(p.quandoChiamare ? [{ id: "quando-chiamare", label: "Quando chiamare" }] : []),
    { id: "domande", label: "Domande per il medico" },
    { id: "fonti", label: "Fonti" },
  ];
  return (
    <div className="ht ht-st ml sn st" data-stress={p.slug}>
      <HomeSimboli />
      <DiariSimboli />
      <MalattieSimboli />
      <StressSimboli />

      <section className="ht-hero ml-hero" aria-labelledby="ht-titolo">
        <Ic id={p.icona} className="ht-art" />
        <div className="ht-wrap">
          <BricioleStress ultima={p.porta} />
          <AiutoSubito />
          <div className="ht-hero-g">
            <span className="ht-ico" aria-hidden="true">
              <Ic id={p.icona} />
            </span>
            <div>
              <p className="ht-kicker">
                Stress · {TIPO[p.tipo]}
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
              <Link prefetch={false} href={`${stressHref(av.slug)}#domande`} className="sn-av-invito" data-testid="invito-autovalutazione">
                <span className="sn-av-invito-ico" aria-hidden="true">
                  <Ic id="st-test" />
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
              <Link prefetch={false} href="/prenditi-cura-di-te/stress/percorso-due-settimane" className="ht-btn">
                Porta anche due settimane di diario <Ic id="go" className="ht-ic" />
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
            <p className="ht-kicker">Nella sezione stress</p>
            <h2 id="correlate-t">Da leggere dopo</h2>
          </div>
          <ul className="ml-correlate">
            {p.correlate.map((s) => {
              const c = getStressPagina(s)!;
              return (
                <li key={s} className="ht-st">
                  <Link prefetch={false} href={stressHref(c.slug)} className="ml-area">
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
        regole="Questa pagina spiega e non fa diagnosi; non indica cure, farmaci, dosi né integratori. Le decisioni sulla cura restano al tuo medico o al tuo psicologo."
      />
      <FineStress />
    </div>
  );
}
