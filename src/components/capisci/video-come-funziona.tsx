"use client";
import "./video.css";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

/**
 * «Come funziona, in un minuto» (15/12/2026, Simone: «un video super wow dentro la sezione, che convinca a farsi leggere il
 * referto e a metterlo nel proprio spazio»).
 *
 * È un video disegnato dal codice, non un file: si vede nitido su ogni schermo, pesa pochi kB, segue il tema e si
 * sfoglia per capitoli. Ogni fotogramma dipende solo dal tempo (`t`), quindi pausa, salto di capitolo e registrazione in
 * MP4 (scripts/video-capisci.mjs) danno sempre la stessa immagine. Sottotitoli sempre accesi; la voce è facoltativa e
 * usa la sintesi vocale del telefono (niente esce dal dispositivo). Valori INVENTATI, gli stessi dell'esempio del sito.
 */

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
/** Avanzamento 0..1 tra `a` e `b` (frazioni della scena), con frenata morbida. */
const seg = (p: number, a: number, b: number) => ease((p - a) / (b - a));
const up = (k: number, dist = 6): CSSProperties => ({ opacity: k, transform: `translateY(${(1 - k) * dist}cqw)` });
const pop = (k: number): CSSProperties => ({ opacity: k, transform: `scale(${0.85 + 0.15 * k})` });

export interface Capitolo {
  titolo: string;
  testo: string;
  ms: number;
}

export const CAPITOLI: Capitolo[] = [
  { titolo: "Il referto", testo: "Il tuo referto, finalmente chiaro. In un minuto ti mostriamo come.", ms: 5500 },
  { titolo: "Il dubbio", testo: "Sigle, numeri, asterischi. E una domanda: che cosa vuol dire?", ms: 7500 },
  { titolo: "Carichi", testo: "Fotografa il foglio o carica il PDF. Bastano pochi secondi.", ms: 7500 },
  { titolo: "Controlli", testo: "Rileggi i valori letti, uno per uno. Paghi solo dopo averli confermati.", ms: 8000 },
  { titolo: "Capisci", testo: "Per ogni esame, una frase semplice: dove sta il tuo numero, e di quanto.", ms: 10000 },
  { titolo: "Le domande", testo: "A colpo d'occhio, e con le domande da fare al medico già scritte per te.", ms: 8000 },
  { titolo: "Il tuo spazio", testo: "Salvalo nel tuo spazio: al prossimo prelievo vedi lo stesso esame, referto dopo referto.", ms: 8500 },
  { titolo: "Dal medico", testo: "Un foglio per la visita. Non è una diagnosi: ti aiuta a parlare meglio con il tuo medico.", ms: 8000 },
];
const STARTS = CAPITOLI.reduce<number[]>((acc, c, i) => [...acc, i ? acc[i - 1] + CAPITOLI[i - 1].ms : 0], []);
export const DURATA = STARTS[STARTS.length - 1] + CAPITOLI[CAPITOLI.length - 1].ms;

function capitoloA(t: number) {
  let i = 0;
  for (let k = 0; k < STARTS.length; k++) if (t >= STARTS[k]) i = k;
  return { i, p: clamp01((t - STARTS[i]) / CAPITOLI[i].ms) };
}

const mmss = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/* ───────────────────────── le scene ───────────────────────── */

function Titolo({ p }: { p: number }) {
  const hl = seg(p, 0.25, 0.6);
  return (
    <div className="vc-center">
      <p className="vc-brand" style={up(seg(p, 0, 0.18), 3)}>
        <span className="vc-logo" aria-hidden>
          C
        </span>
        Cura Privata
      </p>
      <p className="vc-big" style={up(seg(p, 0.08, 0.3))}>
        Il tuo referto,
        <br />
        <em style={{ backgroundSize: `${hl * 100}% 62%` }}>finalmente chiaro.</em>
      </p>
      <p className="vc-sub" style={up(seg(p, 0.45, 0.7), 3)}>
        Capisci il referto · in un minuto
      </p>
    </div>
  );
}

const RIGHE = [
  { n: "Colesterolo LDL", v: "134", u: "mg/dL", r: "< 115", s: "*" },
  { n: "Ferritina", v: "14", u: "ng/mL", r: "30 - 400", s: "*" },
  { n: "Glicemia", v: "92", u: "mg/dL", r: "70 - 99", s: "" },
  { n: "HbA1c", v: "5,1", u: "%", r: "4,0 - 5,6", s: "" },
];

function Foglio({ p, scan = -1, mini = false }: { p: number; scan?: number; mini?: boolean }) {
  return (
    <div className={`vc-sheet${mini ? " is-mini" : ""}`}>
      <div className="vc-sheet-h">
        <b>LABORATORIO ANALISI</b>
        <span>Referto n. 00213 · pag. 1/1</span>
      </div>
      <div className="vc-sheet-cols">
        <span>Esame</span>
        <span>Risultato</span>
        <span>Unità</span>
        <span>Val. rif.</span>
      </div>
      {RIGHE.map((r, i) => (
        <div key={r.n} className="vc-sheet-row" style={{ opacity: mini ? 1 : seg(p, 0.05 + i * 0.06, 0.2 + i * 0.06) }}>
          <span>{r.n}</span>
          <span className="vc-mono">
            {r.v}
            {r.s ? <i className="vc-star">{r.s}</i> : null}
          </span>
          <span className="vc-mono">{r.u}</span>
          <span className="vc-mono">{r.r}</span>
        </div>
      ))}
      <div className="vc-sheet-foot">
        <i />
        <i />
        <i style={{ width: "40%" }} />
      </div>
      {scan >= 0 ? <span className="vc-scan" style={{ top: `${8 + scan * 84}%`, opacity: scan > 0 && scan < 1 ? 1 : 0 }} /> : null}
    </div>
  );
}

function Dubbio({ p }: { p: number }) {
  const q = [seg(p, 0.35, 0.5), seg(p, 0.45, 0.6), seg(p, 0.55, 0.7)];
  return (
    <div className="vc-stack">
      <div style={{ ...up(seg(p, 0, 0.15), 4), transform: `rotate(-2deg) translateY(${(1 - seg(p, 0, 0.15)) * 4}cqw)` }}>
        <Foglio p={p} />
      </div>
      <span className="vc-q" style={{ ...pop(q[0]), left: "62%", top: "30%" }}>
        ?
      </span>
      <span className="vc-q is-small" style={{ ...pop(q[1]), left: "4%", top: "60%" }}>
        ?
      </span>
      <span className="vc-q" style={{ ...pop(q[2]), left: "78%", top: "58%" }}>
        ?
      </span>
      <p className="vc-thought" style={up(seg(p, 0.62, 0.8), 3)}>
        «E quell’asterisco? Che cos’è l’LDL?»
      </p>
    </div>
  );
}

function Carichi({ p }: { p: number }) {
  const enter = seg(p, 0.05, 0.3);
  const scan = clamp01((p - 0.35) / 0.4);
  const done = seg(p, 0.78, 0.9);
  return (
    <div className="vc-stack">
      <div className="vc-phone" style={up(seg(p, 0, 0.15), 8)}>
        <div className="vc-phone-top">
          <span>Carica il referto</span>
        </div>
        <div className="vc-phone-cam" style={{ transform: `translateY(${(1 - enter) * 30}cqw) rotate(${(1 - enter) * 6}deg)`, opacity: enter }}>
          <Foglio p={1} scan={scan} mini />
          <i className="vc-corner tl" />
          <i className="vc-corner tr" />
          <i className="vc-corner bl" />
          <i className="vc-corner br" />
        </div>
        <div className="vc-phone-tabs">
          <span className="is-on">Foto</span>
          <span>PDF</span>
        </div>
        <div className="vc-toast" style={up(done, 3)}>
          <b>✓</b> 4 valori letti
        </div>
      </div>
      <p className="vc-chip vc-chip-lock" style={up(seg(p, 0.55, 0.75), 3)}>
        Cifrato · tuo · cancelli quando vuoi
      </p>
    </div>
  );
}

function Controlli({ p }: { p: number }) {
  return (
    <div className="vc-stack">
      <div className="vc-card vc-verify" style={up(seg(p, 0, 0.15), 6)}>
        <p className="vc-card-k">Controlla i valori letti</p>
        {RIGHE.map((r, i) => {
          const k = seg(p, 0.18 + i * 0.12, 0.28 + i * 0.12);
          return (
            <div key={r.n} className={`vc-vrow${k > 0.5 ? " is-ok" : ""}`}>
              <span>
                <b>{r.n}</b>
                <small className="vc-mono">
                  {r.v} {r.u} · rif. {r.r}
                </small>
              </span>
              <i className="vc-check" style={{ transform: `scale(${0.6 + 0.4 * k})`, opacity: 0.35 + 0.65 * k }}>
                ✓
              </i>
            </div>
          );
        })}
        <div className="vc-pay" style={up(seg(p, 0.72, 0.85), 2)}>
          Tutto giusto · continua
        </div>
      </div>
      <p className="vc-chip" style={up(seg(p, 0.8, 0.95), 3)}>
        I numeri restano quelli del tuo foglio
      </p>
    </div>
  );
}

const FRASE = "Il tuo numero è 134 mg/dL. Il laboratorio indica meno di 115: il numero è sopra, 19 in più del limite, circa il 17%.";

function Capisci({ p }: { p: number }) {
  const bar = seg(p, 0.12, 0.3);
  const marker = 8 + seg(p, 0.22, 0.42) * 74;
  const typed = Math.round(clamp01((p - 0.4) / 0.32) * FRASE.length);
  const def = seg(p, 0.76, 0.9);
  return (
    <div className="vc-stack">
      <div className="vc-card vc-value" style={up(seg(p, 0, 0.12), 6)}>
        <div className="vc-value-top">
          <b>Colesterolo LDL</b>
          <span className="vc-mono">
            134 <small>mg/dL</small>
          </span>
        </div>
        <div className="vc-bar" style={{ opacity: bar }}>
          <i className="vc-band" style={{ width: `${70 * bar}%` }} />
          <b className="vc-dot" style={{ left: `${marker}%`, opacity: seg(p, 0.22, 0.26) }} />
          <span className="vc-tick vc-mono" style={{ left: "70%" }}>
            115
          </span>
        </div>
        <p className="vc-pos" style={{ opacity: seg(p, 0.36, 0.42) }}>
          ↑ Sopra i valori del laboratorio
        </p>
        <p className="vc-frase">
          {FRASE.slice(0, typed)}
          {typed < FRASE.length && p > 0.4 ? <span className="vc-caret" /> : null}
        </p>
        <div className="vc-def" style={up(def, 2)}>
          <small>Che cosa misura</small>
          Il colesterolo che viaggia nel sangue dentro le particelle LDL.
        </div>
      </div>
    </div>
  );
}

function Domande({ p }: { p: number }) {
  const n = (k: number, to: number) => Math.round(seg(p, 0.1, 0.3) * to * k);
  return (
    <div className="vc-stack">
      <div className="vc-card vc-glance" style={up(seg(p, 0, 0.12), 6)}>
        <p className="vc-card-k">A colpo d’occhio</p>
        <p className="vc-glance-t">4 valori letti</p>
        <div className="vc-counts">
          <span>
            <b>{n(1, 2)}</b> dentro
          </span>
          <span className="is-out">
            <b>{n(1, 1)}</b> sopra
          </span>
          <span className="is-out">
            <b>{n(1, 1)}</b> sotto
          </span>
        </div>
      </div>
      <div className="vc-card vc-qs" style={up(seg(p, 0.3, 0.45), 6)}>
        <p className="vc-card-k">Domande per il medico</p>
        {["Colesterolo LDL: il numero è sopra i valori di riferimento. Che cosa significa nel mio caso?", "Ferritina: il numero è sotto. Serve ripetere l’esame?", "Le medicine che prendo cambiano questi numeri?"].map((q, i) => (
          <p key={q} className="vc-qrow" style={up(seg(p, 0.42 + i * 0.12, 0.55 + i * 0.12), 2)}>
            <b>{i + 1}</b>
            {q}
          </p>
        ))}
      </div>
    </div>
  );
}

const STORIA = [
  { d: "mar 2023", v: 148 },
  { d: "feb 2024", v: 141 },
  { d: "mar 2025", v: 139 },
  { d: "oggi", v: 134 },
];

function Spazio({ p }: { p: number }) {
  // Grafico schematico: la fascia è «meno di 115», i punti sono i numeri dei referti. Nessuna linea di tendenza.
  const y = (v: number) => 88 - ((v - 100) / 60) * 78;
  return (
    <div className="vc-stack">
      <div className="vc-card vc-space" style={up(seg(p, 0, 0.12), 6)}>
        <div className="vc-space-h">
          <p className="vc-card-k">Il tuo spazio</p>
          <div className="vc-people">
            <span className="is-on">Io</span>
            <span style={pop(seg(p, 0.6, 0.72))}>Mamma</span>
          </div>
        </div>
        <p className="vc-glance-t">Colesterolo LDL, nel tempo</p>
        <div className="vc-chart">
          <i className="vc-chart-band" style={{ top: `${y(115)}%`, opacity: seg(p, 0.1, 0.2) }} />
          <span className="vc-chart-lim vc-mono" style={{ top: `${y(115)}%`, opacity: seg(p, 0.1, 0.2) }}>
            115
          </span>
          {STORIA.map((s, i) => {
            const k = seg(p, 0.18 + i * 0.1, 0.26 + i * 0.1);
            const x = 12 + i * 25;
            return (
              <span key={s.d}>
                <b className={`vc-pt${i === STORIA.length - 1 ? " is-now" : ""}`} style={{ left: `${x}%`, top: `${y(s.v)}%`, ...pop(k) }} />
                <span className="vc-pt-v vc-mono" style={{ left: `${x}%`, top: `${y(s.v)}%`, opacity: k }}>
                  {s.v}
                </span>
                <span className="vc-pt-d" style={{ left: `${x}%`, opacity: k }}>
                  {s.d}
                </span>
              </span>
            );
          })}
        </div>
        <p className="vc-space-note" style={{ opacity: seg(p, 0.62, 0.75) }}>
          Stesso esame, stessa unità. Che cosa vuol dire, lo valuta il medico.
        </p>
      </div>
      <p className="vc-chip" style={up(seg(p, 0.72, 0.86), 3)}>
        Per te e per chi segui · cancelli quando vuoi
      </p>
    </div>
  );
}

function Medico({ p, finale }: { p: number; finale: boolean }) {
  const card = seg(p, 0, 0.15);
  const end = seg(p, 0.45, 0.62);
  return (
    <div className="vc-stack">
      <div className="vc-a4" style={{ opacity: card * (1 - end), transform: `rotate(${2 - card * 2}deg) translateY(${(1 - card) * 8 - end * 10}cqw) scale(${1 - end * 0.2})` }}>
        <p className="vc-a4-k">Foglio per la visita</p>
        <p className="vc-a4-t">I tuoi valori</p>
        {RIGHE.slice(0, 3).map((r) => (
          <p key={r.n} className={`vc-a4-row${r.s ? " is-out" : ""}`}>
            <span>{r.n}</span>
            <span className="vc-mono">
              {r.v} {r.u}
            </span>
          </p>
        ))}
        <p className="vc-a4-t">Da chiedere</p>
        <i className="vc-line" />
        <i className="vc-line" style={{ width: "70%" }} />
      </div>
      <div className="vc-end" style={{ ...up(end, 4), visibility: end > 0 ? "visible" : "hidden" }}>
        <p className="vc-big is-end">
          Capisci il tuo referto.
          <br />
          <em style={{ backgroundSize: `${seg(p, 0.6, 0.8) * 100}% 62%` }}>Tienilo con te.</em>
        </p>
        <p className="vc-sub">Non è una diagnosi: ti aiuta a parlare meglio con il tuo medico.</p>
        {finale ? null : <span className="vc-sub vc-sub-sm">Esempio con valori inventati</span>}
      </div>
    </div>
  );
}

const SCENE = [Titolo, Dubbio, Carichi, Controlli, Capisci, Domande, Spazio];

/** Un fotogramma, solo in funzione del tempo. Serve anche alla registrazione in MP4. */
export function Fotogramma({ t, finale = false }: { t: number; finale?: boolean }) {
  const { i, p } = capitoloA(Math.min(t, DURATA - 1));
  const fade = Math.min(seg(p, 0, 0.05), i === CAPITOLI.length - 1 ? 1 : 1 - seg(p, 0.95, 1));
  const S = SCENE[i];
  return (
    <div className="vc-scene" style={{ opacity: fade }}>
      {S ? <S p={p} /> : <Medico p={p} finale={finale} />}
    </div>
  );
}

/* ───────────────────────── il lettore ───────────────────────── */

export function VideoComeFunziona({ ctaHref, ctaLabel, autoplay = false, registrazione = false }: { ctaHref: string; ctaLabel: string; autoplay?: boolean; registrazione?: boolean }) {
  const [t, setT] = useState(0);
  const [stato, setStato] = useState<"poster" | "play" | "pausa" | "fine">(autoplay ? "play" : "poster");
  const [voce, setVoce] = useState(false);
  const last = useRef<number | null>(null);
  const capPrima = useRef(-1);
  const { i } = capitoloA(Math.min(t, DURATA - 1));

  // Il tempo avanza con requestAnimationFrame solo mentre il video va. La registrazione lo guida da fuori (window.__vcSeek).
  useEffect(() => {
    if (stato !== "play" || registrazione) return;
    let raf = 0;
    const tick = (now: number) => {
      const dt = last.current == null ? 0 : now - last.current;
      last.current = now;
      setT((x) => {
        const n = x + dt;
        if (n >= DURATA) {
          setStato("fine");
          return DURATA;
        }
        return n;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      last.current = null;
    };
  }, [stato, registrazione]);

  useEffect(() => {
    if (!registrazione) return;
    (window as unknown as { __vcSeek?: (ms: number) => void }).__vcSeek = (ms: number) => setT(ms);
  }, [registrazione]);

  // La voce legge il sottotitolo a ogni capitolo nuovo, solo se la persona l'ha accesa.
  useEffect(() => {
    if (!voce || stato !== "play" || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (capPrima.current === i) return;
    capPrima.current = i;
    const u = new SpeechSynthesisUtterance(CAPITOLI[i].testo);
    u.lang = "it-IT";
    u.rate = 0.98;
    const v = window.speechSynthesis.getVoices().find((x) => x.lang?.toLowerCase().startsWith("it"));
    if (v) u.voice = v;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }, [i, voce, stato]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!voce || stato === "pausa" || stato === "fine") window.speechSynthesis.cancel();
    if (stato === "pausa") capPrima.current = -1;
  }, [voce, stato]);
  useEffect(() => () => void (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.cancel()), []);

  const vai = useCallback((k: number) => {
    capPrima.current = -1;
    setT(STARTS[k] + 1);
    setStato("play");
  }, []);
  const toggle = () => {
    if (stato === "fine") {
      vai(0);
      return;
    }
    setStato((s) => (s === "play" ? "pausa" : "play"));
  };

  const finito = stato === "fine";
  return (
    <figure className={`vc${registrazione ? " is-rec" : ""}`} data-durata={DURATA} aria-label="Video: come funziona Capisci il referto, in un minuto" data-testid="video-capisci">
      <div className="vc-stage" onClick={stato === "poster" ? undefined : toggle} data-stato={stato}>
        <div className="vc-glow" aria-hidden />
        <div aria-hidden>
          <Fotogramma t={stato === "poster" ? CAPITOLI[0].ms * 0.9 : t} finale={finito} />
        </div>
        {stato !== "poster" ? <span className="vc-tag">Esempio · valori inventati</span> : null}
        {stato !== "poster" ? (
          <p className="vc-caption" aria-live="polite">
            {CAPITOLI[i].testo}
          </p>
        ) : null}
        {stato === "poster" ? (
          <button type="button" className="vc-poster" onClick={() => vai(0)} data-testid="video-play">
            <span className="vc-play" aria-hidden>
              <Play />
            </span>
            <span className="vc-poster-t">Guarda come funziona</span>
            <span className="vc-poster-d">1 minuto · con sottotitoli</span>
          </button>
        ) : null}
        {finito ? (
          <div className="vc-final" onClick={(e) => e.stopPropagation()}>
            <Link href={ctaHref} className="vc-cta" data-track="cta-capisci-video">
              {ctaLabel} <ArrowRight aria-hidden />
            </Link>
            <button type="button" className="vc-again" onClick={() => vai(0)}>
              <RotateCcw aria-hidden /> Rivedi
            </button>
          </div>
        ) : null}
      </div>
      {registrazione ? null : (
        <div className="vc-bar-ctl">
          <button type="button" className="vc-btn" onClick={stato === "poster" ? () => vai(0) : toggle} aria-label={stato === "play" ? "Pausa" : finito ? "Rivedi" : "Guarda"}>
            {stato === "play" ? <Pause aria-hidden /> : finito ? <RotateCcw aria-hidden /> : <Play aria-hidden />}
          </button>
          <ol className="vc-chapters" aria-label="Capitoli del video">
            {CAPITOLI.map((c, k) => {
              const fill = clamp01((t - STARTS[k]) / c.ms);
              return (
                <li key={c.titolo} style={{ flexGrow: c.ms }}>
                  <button type="button" onClick={() => vai(k)} aria-label={`Capitolo ${k + 1}: ${c.titolo}`} aria-current={k === i && stato !== "poster" ? "step" : undefined}>
                    <i style={{ width: `${(stato === "poster" ? 0 : fill) * 100}%` }} />
                  </button>
                </li>
              );
            })}
          </ol>
          <span className="vc-time" aria-hidden>
            {mmss(t)} / {mmss(DURATA)}
          </span>
          <button type="button" className="vc-btn vc-voice" aria-pressed={voce} onClick={() => setVoce((v) => !v)} aria-label={voce ? "Spegni la voce" : "Accendi la voce"}>
            {voce ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />}
            <span>Voce</span>
          </button>
        </div>
      )}
      {registrazione ? null : (
        <figcaption className="vc-cap">
          <span className="vc-cap-now">
            {stato === "poster" ? "Otto capitoli, da toccare per saltare." : `Capitolo ${i + 1} di ${CAPITOLI.length}: ${CAPITOLI[i].titolo}`}
          </span>
          <details className="vc-transcript">
            <summary>Leggi il testo del video</summary>
            <ol>
              {CAPITOLI.map((c) => (
                <li key={c.titolo}>
                  <b>{c.titolo}.</b> {c.testo}
                </li>
              ))}
            </ol>
          </details>
        </figcaption>
      )}
    </figure>
  );
}
