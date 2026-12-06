"use client";

import { Dumbbell, Plus, RotateCcw } from "lucide-react";
import { MOVIMENTO_OBIETTIVO } from "@/content/benessere";
import { lunediIso, num, useLocale, useOggi } from "./memoria";

/**
 * I minuti della settimana (5/12/2026, «60 miglioramenti» 1.16). OMS 2020: 150 minuti di attività moderata a settimana,
 * oppure 75 di attività intensa (qui un minuto intenso conta doppio), più due giorni di rinforzo dei muscoli.
 */
type Sett = { min: number; intensi: number; forza: number };

export function ContaMinuti() {
  const oggi = useOggi();
  const [s, setS] = useLocale<Sett>(oggi ? `cp-movimento-${lunediIso(oggi)}` : null, { min: 0, intensi: 0, forza: 0 });
  const [m, setM] = useLocale("cp-movimento-ultimo", "30");
  const tot = s.min + s.intensi * 2;
  const pct = Math.min(100, Math.round((tot / MOVIMENTO_OBIETTIVO) * 100));
  const add = (tipo: "min" | "intensi") => {
    const n = Math.round(num(m));
    if (!Number.isFinite(n) || n <= 0 || n > 600) return;
    setS({ ...s, [tipo]: s[tipo] + n });
  };
  return (
    <div className="ss-box" data-testid="conta-minuti">
      <div className="ss-tot" aria-live="polite">
        <p>
          <b>{tot}</b> di {MOVIMENTO_OBIETTIVO} minuti questa settimana{s.intensi ? ` (di cui ${s.intensi} intensi, che contano doppio)` : ""}
        </p>
        <span className="ss-bar" aria-hidden="true">
          <i style={{ width: `${pct}%` }} />
        </span>
      </div>
      <div className="ss-form">
        <label>
          Quanti minuti?
          <input inputMode="numeric" value={m} onChange={(e) => setM(e.target.value)} />
        </label>
        <button type="button" className="ss-btn" onClick={() => add("min")} data-testid="aggiungi-moderato">
          <Plus aria-hidden /> Passo svelto, bici, ballo
        </button>
        <button type="button" className="ss-btn ss-btn-line" onClick={() => add("intensi")}>
          <Plus aria-hidden /> Corsa, nuoto, salita (intenso)
        </button>
      </div>
      <p className="ss-forza">
        <Dumbbell aria-hidden /> Giorni di rinforzo dei muscoli: <b>{s.forza}</b> di 2
        <button type="button" className="ss-link" onClick={() => setS({ ...s, forza: Math.min(7, s.forza + 1) })}>
          + un giorno
        </button>
      </p>
      <div className="ss-foot">
        <button type="button" className="ss-link" onClick={() => setS({ min: 0, intensi: 0, forza: 0 })}>
          <RotateCcw aria-hidden /> Azzera la settimana
        </button>
        <p>Il conto riparte ogni lunedì e resta solo su questo telefono. Anche 10 minuti alla volta contano.</p>
      </div>
    </div>
  );
}
