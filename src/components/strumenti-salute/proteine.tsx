"use client";

import { CIBI_PROTEINE, proteineGiorno } from "@/content/benessere";
import { fmt, num, useLocale } from "./memoria";

/** Quante proteine al giorno (5/12/2026, «60 miglioramenti» 1.12): il conto dei LARN, con porzioni vere. */
export function CalcolaProteine() {
  const [d, setD] = useLocale("cp-proteine", { kg: "", eta: "" });
  const r = proteineGiorno(num(d.kg), num(d.eta));
  return (
    <div className="ss-box" data-testid="calcola-proteine">
      <div className="ss-form">
        <label>
          Peso, in kg
          <input inputMode="decimal" value={d.kg} onChange={(e) => setD({ ...d, kg: e.target.value })} placeholder="per esempio 70" />
        </label>
        <label>
          Età
          <input inputMode="numeric" value={d.eta} onChange={(e) => setD({ ...d, eta: e.target.value })} placeholder="per esempio 62" />
        </label>
      </div>
      <div className="ss-ris" aria-live="polite">
        {r ? (
          <>
            <p>
              Circa <b>{r.g} g di proteine al giorno</b>: {fmt(r.fattore)} g per ogni kg di peso, il riferimento dei LARN per {r.fattore > 1 ? "chi ha 60 anni o più" : "gli adulti"}.
            </p>
            <p className="ss-nota">Con malattie dei reni, o se il medico ti ha dato un&apos;indicazione diversa, vale la sua. Se il peso è molto alto, il conto va fatto con il medico o il dietista.</p>
          </>
        ) : (
          <p className="ss-nota">Scrivi peso ed età: il conto lo facciamo qui, sul telefono.</p>
        )}
      </div>
      <table className="ss-tab">
        <caption>Quante proteine ci sono, per porzione (valori indicativi)</caption>
        <thead>
          <tr>
            <th scope="col">Cibo</th>
            <th scope="col">Porzione</th>
            <th scope="col">Proteine</th>
          </tr>
        </thead>
        <tbody>
          {CIBI_PROTEINE.map((c) => (
            <tr key={c.nome}>
              <th scope="row">{c.nome}</th>
              <td>{c.porzione}</td>
              <td>circa {c.g} g</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
