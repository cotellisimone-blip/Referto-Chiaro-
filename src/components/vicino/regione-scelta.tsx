"use client";

import { REGIONI } from "@/content/regioni";
import { useLocale } from "@/components/strumenti-salute/memoria";
import { RegioneBox } from "./regione-box";

/** «La tua Regione» (5/12/2026, punto 3.1): la scelta resta su questo telefono, nessun dato inviato. */
export function RegioneScelta() {
  const [slug, setSlug, pronto] = useLocale<string>("cp-regione", "");
  const r = REGIONI.find((x) => x.slug === slug) ?? null;
  return (
    <div className="ss-box" data-testid="regione-scelta">
      <label className="ss-k" htmlFor="vt-reg-sel">
        In quale Regione vivi?
      </label>
      <select id="vt-reg-sel" className="ss-q" value={pronto ? slug : ""} onChange={(e) => setSlug(e.target.value)}>
        <option value="">Scegli la Regione</option>
        {REGIONI.map((x) => (
          <option key={x.slug} value={x.slug}>
            {x.nome}
          </option>
        ))}
      </select>
      {r ? <RegioneBox r={r} /> : <p className="ss-nota">La ricordiamo su questo telefono, così la prossima volta la trovi già scelta.</p>}
    </div>
  );
}
