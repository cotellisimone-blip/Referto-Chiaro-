"use client";

import { useState } from "react";

/**
 * Il grafico della tessera «Nel tempo» (5/12/2026, «60 miglioramenti» 3.11): toccando un punto leggi data e valore.
 * Sono numeri INVENTATI, come dice l'etichetta «Esempio»: servono a far vedere come si legge un andamento (il valore,
 * la fascia del laboratorio, la direzione), non a dire se un numero va bene.
 */
const PUNTI = [
  { x: 14, y: 16, data: "Gen 2025", val: "212 mg/dL" },
  { x: 47, y: 30, data: "Giu 2025", val: "188 mg/dL" },
  { x: 80, y: 24, data: "Nov 2025", val: "196 mg/dL" },
  { x: 113, y: 38, data: "Mag 2026", val: "174 mg/dL" },
  { x: 146, y: 33, data: "Nov 2026", val: "181 mg/dL" },
];

export function MiniAndamento() {
  const [i, setI] = useState(PUNTI.length - 1);
  const p = PUNTI[i]!;
  return (
    <span className="hb-mini hb-w-svg hb-w-and hb-and-x" data-testid="mini-andamento">
      <svg viewBox="0 0 160 62" preserveAspectRatio="none" focusable="false" aria-hidden="true">
        <rect className="hb-bn" x="0" y="25" width="160" height="20" />
        <path className="hb-bl" d="M0 25h160M0 45h160" />
        <path className="hb-ln" d="M14 16L47 30 80 24 113 38 146 33" />
        {PUNTI.map((q, k) => (
          <path key={q.x} className={`hb-pt${k === i ? " hb-ul" : ""}`} d={`M${q.x} ${q.y}l.01 0`} />
        ))}
      </svg>
      <span className="hb-and-tap" role="group" aria-label="Colesterolo totale di esempio: tocca un punto">
        {PUNTI.map((q, k) => (
          <button key={q.x} type="button" style={{ left: `${(q.x / 160) * 100}%` }} aria-pressed={k === i} aria-label={`${q.data}: ${q.val}`} onClick={() => setI(k)} />
        ))}
      </span>
      <span className="hb-and-lab" aria-live="polite">
        <b>{p.val}</b> {p.data} · colesterolo totale, esempio. La fascia è quella stampata dal laboratorio.
      </span>
      <i className="hb-tag">Esempio</i>
    </span>
  );
}
