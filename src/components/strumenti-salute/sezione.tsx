import type { ReactNode } from "react";

/** Una sezione «strumento» dentro le pagine a tema (TemaPage, slot `dopo`): stesso ritmo delle altre sezioni. */
export function SezioneStrumento({ id, kicker, titolo, testo, children }: { id: string; kicker?: string; titolo: string; testo?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="ht-sec ss-sez" aria-labelledby={`${id}-titolo`}>
      <div className="ht-wrap">
        <div className="ht-sec-h">
          {kicker ? <p className="ht-kicker">{kicker}</p> : null}
          <h2 id={`${id}-titolo`}>{titolo}</h2>
          {testo ? <p>{testo}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Domande frequenti visibili (le stesse vanno nel JSON-LD della pagina con PageLd faq). */
export function FaqVisibili({ faq }: { faq: { q: string; a: string }[] }) {
  return (
    <dl className="ss-faq">
      {faq.map((f) => (
        <div key={f.q}>
          <dt>{f.q}</dt>
          <dd>{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}
