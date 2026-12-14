import Link from "next/link";
import { IndiceAgganciato } from "@/components/malattie/indice-agganciato";
import { HomeSimboli, Ic } from "@/components/home-b/simboli";
import { MalattieSimboli } from "@/components/malattie/simboli";
import { BloccoView, Fiducia, Fonti } from "@/components/sonno/pagina";
import { PROVE_TESTO, TAPPE, alimHref, getAlimPagina, type AlimPagina } from "@/content/alimentazione";
import { AlimSimboli } from "./simboli";
import { ProveTappa } from "./progresso";
import "@/components/temi/temi.css";
import "@/components/diari/diari.css";
import "@/components/malattie/malattie.css";
import "@/components/sonno/sonno.css";
import "./alimentazione.css";

/**
 * Una pagina del percorso alimentazione (11/12/2026): una tappa o una scheda dieta. Stessa veste delle pagine sonno
 * e malattia, nel verde della tessera Alimentazione. Il testo è in src/content/alimentazione.
 */

const FACILE: Record<string, string> = { facile: "Facile da seguire", media: "Richiede un po' di impegno", impegnativa: "Impegnativa da seguire" };

function Briciole({ ultima }: { ultima: string }) {
  return (
    <nav aria-label="Sei qui">
      <p className="ht-crumb">
        <Link prefetch={false} href="/">Home</Link> <span aria-hidden>/</span> <Link prefetch={false} href="/prevenzione">Prevenzione</Link> <span aria-hidden>/</span>{" "}
        <Link prefetch={false} href="/prevenzione/alimentazione">Alimentazione</Link> <span aria-hidden>/</span> <span>{ultima}</span>
      </p>
    </nav>
  );
}

export function AlimPaginaView({ p }: { p: AlimPagina }) {
  const tappa = p.tipo === "tappa" ? p : null;
  const dieta = p.tipo === "dieta" ? p : null;
  const prossima = tappa ? (TAPPE.find((t) => t.numero === tappa.numero + 1) ?? null) : null;
  const indice = [
    ...(dieta ? [{ id: "a-colpo-d-occhio", label: "A colpo d'occhio" }] : []),
    ...p.sezioni.map((s) => ({ id: s.id, label: s.titolo.length > 34 ? s.kicker : s.titolo })),
    ...(tappa ? [{ id: "impegno", label: "L'impegno della settimana" }] : []),
    { id: "domande", label: "Domande per il medico" },
    { id: "fonti", label: "Fonti" },
  ];
  return (
    <div className="ht ht-al ml sn al" data-alimentazione={p.slug}>
      <HomeSimboli />
      <MalattieSimboli />
      <AlimSimboli />

      <section className="ht-hero ml-hero" aria-labelledby="ht-titolo">
        <Ic id={p.icona} className="ht-art" />
        <div className="ht-wrap">
          <Briciole ultima={p.porta} />
          <div className="ht-hero-g">
            <span className="ht-ico" aria-hidden="true">
              <Ic id={p.icona} />
            </span>
            <div>
              <p className="ht-kicker">
                {tappa ? `Il percorso · Tappa ${tappa.numero} di ${TAPPE.length}` : "Diete e regimi"}
                <span className="ht-stato">Bozza</span>
              </p>
              <h1 id="ht-titolo">
                {p.titolo} <em><span>{p.em}</span></em>
              </h1>
            </div>
          </div>

          <div className="ml-breve">
            <p className="ml-breve-t">In breve</p>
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

      {dieta ? (
        <section className="ht-sec ml-sec" id="a-colpo-d-occhio" aria-labelledby="occhio-t">
          <div className="ht-wrap">
            <div className="al-scheda">
              <p className="ht-kicker">A colpo d&apos;occhio</p>
              <h2 id="occhio-t" className="ml-h2">
                {dieta.scheda.inUnaRiga}
              </h2>
              <div className="al-badge-r">
                <span className="al-badge" data-prove={dieta.scheda.prove}>
                  {PROVE_TESTO[dieta.scheda.prove]}
                </span>
                <span className="al-badge al-badge-line">{FACILE[dieta.scheda.facile]}</span>
              </div>
              <p className="ml-p">{dieta.scheda.perche}</p>
              <dl className="al-dl">
                <div>
                  <dt>Nel piatto</dt>
                  <dd>{dieta.scheda.nelPiatto}</dd>
                </div>
                <div>
                  <dt>Che cosa si toglie</dt>
                  <dd>{dieta.scheda.tolti}</dd>
                </div>
              </dl>
              <div className="sn-riquadro sn-riquadro-attenzione al-chi" role="note">
                <span className="sn-riquadro-ico" aria-hidden="true">
                  <Ic id="allarme" />
                </span>
                <div>
                  <p className="sn-riquadro-t">Prima ne parla con il medico chi ha</p>
                  <ul className="al-chi-l">
                    {dieta.scheda.attenzione.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {p.sezioni.map((s) => (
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
          </div>
        </section>
      ))}

      {tappa ? (
        <section className="ht-sec ml-sec" id="impegno" aria-labelledby="impegno-t">
          <div className="ht-wrap">
            <div className="al-impegno">
              <p className="ht-kicker">L&apos;impegno della settimana</p>
              <h2 id="impegno-t" className="ml-h2">
                {tappa.impegno.titolo}
              </h2>
              <p className="ml-p">{tappa.impegno.testo}</p>
              <p className="al-prove-t">Da provare, e spuntare quando l&apos;hai fatto:</p>
              <ProveTappa slug={tappa.slug} numero={tappa.numero} prova={tappa.prova} prossima={prossima ? { href: alimHref(prossima.slug), porta: prossima.porta } : null} />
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
            <p className="ht-kicker">Nel percorso alimentazione</p>
            <h2 id="correlate-t">Da leggere dopo</h2>
          </div>
          <ul className="ml-correlate">
            {p.correlate.map((s) => {
              const c = getAlimPagina(s)!;
              return (
                <li key={s} className="ht-al">
                  <Link prefetch={false} href={alimHref(c.slug)} className="ml-area">
                    <span className="ml-area-ico" aria-hidden="true">
                      <Ic id={c.icona} />
                    </span>
                    <span className="ml-area-k">{c.tipo === "tappa" ? `Tappa ${c.numero}` : "Dieta"}</span>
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
        regole="Questa pagina spiega e non prescrive: non indica diete su misura, calorie, chili da perdere, integratori né dosi. Con una malattia, in gravidanza o se prendi farmaci, le decisioni sull'alimentazione si prendono con il medico."
      />

      <section className="ht-sec ht-end" aria-label="Da qui">
        <div className="ht-wrap">
          <div className="ht-azioni">
            <Link prefetch={false} href="/prevenzione/alimentazione#percorso" className="ht-btn">
              Il percorso in 12 tappe <Ic id="go" className="ht-ic" />
            </Link>
            <Link prefetch={false} href="/prevenzione/alimentazione#diete" className="ht-btn ht-btn-line">
              Tutte le diete a confronto
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
