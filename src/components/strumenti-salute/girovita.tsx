"use client";

import { FASCE_BMI, GIROVITA, bmi } from "@/content/benessere";
import { fmt, num, useLocale } from "./memoria";

/**
 * Girovita e BMI insieme (5/12/2026, «60 miglioramenti» 1.13). Mostriamo dove cadono i numeri nelle tabelle pubbliche
 * dell'OMS, e diciamo i limiti del BMI. Non è una valutazione della persona: quella la fa il medico.
 */
export function GirovitaBmi() {
  const [d, setD] = useLocale("cp-girovita", { sesso: "", cm: "", kg: "", vita: "" });
  const b = bmi(num(d.kg), num(d.cm));
  const fascia = b === null ? null : FASCE_BMI.find((f) => b >= f.da && b < f.a);
  const vita = num(d.vita);
  const s = d.sesso === "donna" || d.sesso === "uomo" ? GIROVITA[d.sesso] : null;
  const vitaOk = Number.isFinite(vita) && vita >= 50 && vita <= 200;
  return (
    <div className="ss-box" data-testid="girovita-bmi">
      <div className="ss-form">
        <label>
          Sesso
          <select value={d.sesso} onChange={(e) => setD({ ...d, sesso: e.target.value })}>
            <option value="">Scegli</option>
            <option value="donna">Donna</option>
            <option value="uomo">Uomo</option>
          </select>
        </label>
        <label>
          Altezza, cm
          <input inputMode="numeric" value={d.cm} onChange={(e) => setD({ ...d, cm: e.target.value })} placeholder="168" />
        </label>
        <label>
          Peso, kg
          <input inputMode="decimal" value={d.kg} onChange={(e) => setD({ ...d, kg: e.target.value })} placeholder="70" />
        </label>
        <label>
          Girovita, cm
          <input inputMode="numeric" value={d.vita} onChange={(e) => setD({ ...d, vita: e.target.value })} placeholder="88" />
        </label>
      </div>
      <div className="ss-due" aria-live="polite">
        <div>
          <p className="ss-k">BMI</p>
          <p className="ss-big">{b === null ? "—" : fmt(b)}</p>
          <ul className="ss-fasce">
            {FASCE_BMI.map((f) => (
              <li key={f.nome} className={fascia?.nome === f.nome ? "is-on" : undefined}>
                <span>{f.nome}</span>
                <small>{f.a === 99 ? `da ${fmt(f.da)}` : f.da === 0 ? `sotto ${fmt(f.a)}` : `${fmt(f.da)}–${fmt(f.a - 0.1)}`}</small>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="ss-k">Girovita</p>
          <p className="ss-big">{vitaOk ? `${fmt(vita, 0)} cm` : "—"}</p>
          {s ? (
            <ul className="ss-fasce">
              <li className={vitaOk && vita < s.aumentato ? "is-on" : undefined}>
                <span>Sotto la prima soglia</span>
                <small>meno di {s.aumentato} cm</small>
              </li>
              <li className={vitaOk && vita >= s.aumentato && vita < s.alto ? "is-on" : undefined}>
                <span>Rischio aumentato</span>
                <small>
                  {s.aumentato}–{s.alto - 1} cm
                </small>
              </li>
              <li className={vitaOk && vita >= s.alto ? "is-on" : undefined}>
                <span>Rischio alto</span>
                <small>da {s.alto} cm</small>
              </li>
            </ul>
          ) : (
            <p className="ss-nota">Scegli il sesso per vedere le soglie.</p>
          )}
        </div>
      </div>
      <p className="ss-nota">
        Il BMI non distingue muscoli e grasso e non vale allo stesso modo per tutti (sportivi, anziani, gravidanza). Il girovita dice dove si accumula il
        grasso: si misura in piedi, a metà tra l&apos;ultima costola e l&apos;osso del bacino, dopo aver espirato. Tabelle dell&apos;OMS per gli adulti. I numeri
        restano solo su questo telefono.
      </p>
    </div>
  );
}
