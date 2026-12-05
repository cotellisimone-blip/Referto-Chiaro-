"use client";

import { Minus, Plus, RotateCcw } from "lucide-react";
import { CIBI_FIBRE, FIBRE_OBIETTIVO } from "@/content/benessere";
import { fmt, oggiIso, useLocale, useOggi } from "./memoria";

/** Contatore delle fibre di oggi (5/12/2026, «60 miglioramenti» 1.10). Conti con valori indicativi: non è un giudizio. */
export function ContaFibre() {
  const oggi = useOggi();
  const [porzioni, setPorzioni] = useLocale<Record<string, number>>(oggi ? `cp-fibre-${oggiIso(oggi)}` : null, {});
  const tot = CIBI_FIBRE.reduce((s, c) => s + (porzioni[c.id] ?? 0) * c.g, 0);
  const pct = Math.min(100, Math.round((tot / FIBRE_OBIETTIVO) * 100));
  const gruppi = [...new Set(CIBI_FIBRE.map((c) => c.gruppo))];
  return (
    <div className="ss-box" data-testid="conta-fibre">
      <div className="ss-tot" aria-live="polite">
        <p>
          <b>{fmt(tot)} g</b> di fibra oggi, su un obiettivo di almeno {FIBRE_OBIETTIVO} g
        </p>
        <span className="ss-bar" aria-hidden="true">
          <i style={{ width: `${pct}%` }} />
        </span>
      </div>
      {gruppi.map((g) => (
        <fieldset key={g} className="ss-gr">
          <legend>{g}</legend>
          <ul className="ss-cibi">
            {CIBI_FIBRE.filter((c) => c.gruppo === g).map((c) => {
              const n = porzioni[c.id] ?? 0;
              return (
                <li key={c.id} className={n ? "is-on" : undefined}>
                  <span className="ss-cibo">
                    <b>{c.nome}</b>
                    <small>
                      {c.porzione} · circa {fmt(c.g)} g
                    </small>
                  </span>
                  <span className="ss-pm">
                    <button type="button" aria-label={`Togli una porzione: ${c.nome}`} disabled={!n} onClick={() => setPorzioni({ ...porzioni, [c.id]: Math.max(0, n - 1) })}>
                      <Minus aria-hidden />
                    </button>
                    <output aria-label={`Porzioni di ${c.nome}`}>{n}</output>
                    <button type="button" aria-label={`Aggiungi una porzione: ${c.nome}`} onClick={() => setPorzioni({ ...porzioni, [c.id]: Math.min(9, n + 1) })}>
                      <Plus aria-hidden />
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
      <div className="ss-foot">
        <button type="button" className="ss-link" onClick={() => setPorzioni({})}>
          <RotateCcw aria-hidden /> Ricomincia
        </button>
        <p>Valori indicativi per porzione, arrotondati. Il conto resta solo su questo telefono e si azzera ogni giorno. Se aumenti le fibre, fallo poco alla volta e bevi acqua.</p>
      </div>
    </div>
  );
}
