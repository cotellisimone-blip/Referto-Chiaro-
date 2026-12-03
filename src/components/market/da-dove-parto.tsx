"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Baby, BatteryLow, Bone, Compass, Droplet, Dumbbell, HeartPulse, Moon, ShieldPlus, Sparkles, Sprout, X, type LucideIcon } from "lucide-react";
import { Jar } from "@/components/wow/jar";

/**
 * «Da dove parto?» (3/12/2026): una fila di temi che mostra solo le categorie con una frase autorizzata dall'Unione
 * europea su quel tema (i collegamenti stanno in src/content/market.ts, verificati da tests/unit/market.test.ts).
 *
 * Senza JavaScript i temi sono collegamenti: aprono il riquadro del tema (`:target`) con le categorie e la frase citata
 * per intero, e da lì si salta alla categoria. Con JavaScript diventano pulsanti (`aria-pressed`) che in più nascondono
 * dalla pagina le altre categorie; «Mostra tutto» rimette tutto. Qui non entra mai un valore del referto.
 */
export interface TemaParto {
  id: string;
  label: string;
  categorie: { id: string; nome: string; frase: string; colori: [string, string] }[];
  nota?: { testo: string; href: string; link: string };
}

export interface TestiParto {
  partoKicker: string;
  partoTitolo: string;
  partoEm: string;
  partoLead: string;
  partoTemi: string;
  partoUna: string;
  partoPiu: string;
  partoAvviso: string;
  partoTutto: string;
  partoStatoTutto: string;
  partoStatoFiltro: string;
}

const ICONE: Record<string, LucideIcon> = {
  intestino: Sprout,
  stanchezza: BatteryLow,
  ossa: Bone,
  muscoli: Dumbbell,
  immunitario: ShieldPlus,
  cuore: HeartPulse,
  sonno: Moon,
  pelle: Sparkles,
  gravidanza: Baby,
  "globuli-rossi": Droplet,
};

const fermo = () => () => {};

export function DaDoveParto({ temi, testi }: { temi: TemaParto[]; testi: TestiParto }) {
  const js = useSyncExternalStore(
    fermo,
    () => true,
    () => false,
  );
  const [attivo, setAttivo] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);
  const daClic = useRef(false);

  /** Nasconde dalla pagina le categorie fuori dal tema (e le sezioni rimaste vuote); `null` rimette tutto. */
  const applica = useCallback(
    (id: string | null) => {
      const mk = root.current?.closest<HTMLElement>(".mk");
      if (!mk) return;
      const tema = id ? temi.find((t) => t.id === id) : null;
      const dentro = tema ? new Set(tema.categorie.map((c) => c.id)) : null;
      mk.querySelectorAll<HTMLElement>("[data-cat]").forEach((el) => {
        el.hidden = !!dentro && !dentro.has(el.dataset.cat ?? "");
      });
      mk.querySelectorAll<HTMLElement>("[data-testid^='market-sezione-']").forEach((s) => {
        s.hidden = !!dentro && !s.querySelector("article[data-cat]:not([hidden])");
      });
      if (tema) mk.setAttribute("data-filtro", tema.id);
      else mk.removeAttribute("data-filtro");
    },
    [temi],
  );

  const scegli = useCallback(
    (id: string | null) => {
      applica(id);
      setAttivo(id);
    },
    [applica],
  );

  useEffect(() => {
    // Chi arriva con «#da-…» nell'indirizzo trova il tema già scelto.
    const m = /^#da-(.+)$/.exec(window.location.hash);
    const iniziale = m ? temi.find((t) => t.id === m[1]) : null;
    const t = iniziale ? window.setTimeout(() => scegli(iniziale.id), 0) : 0;
    // Un collegamento interno verso una categoria o una sezione nascosta: prima si rimette tutto, poi il salto funziona.
    const suClic = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href^='#']") : null;
      const id = a ? decodeURIComponent(a.getAttribute("href")!.slice(1)) : "";
      const el = id ? document.getElementById(id) : null;
      if (el?.closest("[hidden]")) scegli(null);
    };
    document.addEventListener("click", suClic, true);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("click", suClic, true);
    };
  }, [temi, scegli]);

  useEffect(() => {
    if (!daClic.current || !attivo) return;
    daClic.current = false;
    document.getElementById(`da-${attivo}`)?.scrollIntoView({ block: "nearest" });
  }, [attivo]);

  const temaAttivo = temi.find((t) => t.id === attivo);

  return (
    <section id="parto" ref={root} className={`mk-parto${js ? " mk-parto-js" : ""}`} aria-labelledby="parto-h" data-testid="market-parto">
      <div className="mk-wrap">
        <div className="mk-sez-head">
          <span className="mk-num mk-num-txt">
            <Compass aria-hidden /> {testi.partoKicker}
          </span>
          <h2 id="parto-h" className="mk-h2">
            {testi.partoTitolo} <em>{testi.partoEm}</em>
          </h2>
          <p className="mk-sez-lead">{testi.partoLead}</p>
        </div>

        <ul className="mk-temi" aria-label={testi.partoTemi} data-testid="market-temi">
          {temi.map((t) => {
            const Icona = ICONE[t.id] ?? Compass;
            const dentro = (
              <>
                <Icona aria-hidden />
                <span>{t.label}</span>
                <span className="mk-tema-n">
                  {t.categorie.length}
                  <span className="sr-only"> {t.categorie.length === 1 ? "categoria" : "categorie"}</span>
                </span>
              </>
            );
            return (
              <li key={t.id}>
                {js ? (
                  <button
                    type="button"
                    className="mk-tema"
                    aria-pressed={attivo === t.id}
                    aria-controls={`da-${t.id}`}
                    data-tema={t.id}
                    onClick={() => {
                      daClic.current = true;
                      scegli(attivo === t.id ? null : t.id);
                    }}
                  >
                    {dentro}
                  </button>
                ) : (
                  <a className="mk-tema" href={`#da-${t.id}`} data-tema={t.id}>
                    {dentro}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <p className="sr-only" role="status" data-testid="market-parto-stato">
          {js ? (temaAttivo ? `${testi.partoStatoFiltro} ${temaAttivo.label}.` : testi.partoStatoTutto) : ""}
        </p>

        {temi.map((t) => (
          <div key={t.id} id={`da-${t.id}`} className="mk-esito" data-on={attivo === t.id ? "" : undefined} role="region" aria-labelledby={`da-${t.id}-h`} data-testid="market-esito">
            <div className="mk-esito-top">
              <div>
                <h3 id={`da-${t.id}-h`} className="mk-esito-h">
                  {t.label}
                </h3>
                <p className="mk-esito-n">
                  <b>{t.categorie.length}</b> {t.categorie.length === 1 ? testi.partoUna : testi.partoPiu}
                </p>
              </div>
              {js ? (
                <button type="button" className="mk-esito-x" onClick={() => scegli(null)} data-testid="market-mostra-tutto">
                  <X aria-hidden /> {testi.partoTutto}
                </button>
              ) : (
                <a className="mk-esito-x" href="#parto">
                  <X aria-hidden /> {testi.partoTutto}
                </a>
              )}
            </div>
            <ul className="mk-esito-l">
              {t.categorie.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`}>
                    <Jar c={c.colori[0]} d={c.colori[1]} size={34} />
                    <span className="mk-esito-t">
                      <b>{c.nome}</b>
                      <span>«{c.frase}»</span>
                    </span>
                    <ArrowRight aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            {t.nota ? (
              <p className="mk-esito-nota">
                {t.nota.testo}{" "}
                <a href={t.nota.href}>
                  {t.nota.link} <ArrowRight aria-hidden />
                </a>
              </p>
            ) : null}
            <p className="mk-esito-avv">{testi.partoAvviso}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
