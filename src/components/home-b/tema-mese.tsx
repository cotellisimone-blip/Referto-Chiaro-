"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TEMI, temaDelMese, type TemaMese } from "@/content/stagioni";

/**
 * 5/12/2026 (punto 17 dei «20 punti»): il tema del mese in home. La pagina è statica, quindi il mese si sceglie nel
 * browser dopo il caricamento (prima si vede il primo tema: Next.js non legge l'orologio mentre prepara le pagine statiche): così il tema cambia da solo anche senza ricompilare.
 */
export function TemaDelMese({ iniziale }: { iniziale: number }) {
  const [t, setT] = useState<TemaMese>(TEMI[iniziale] ?? TEMI[0]);
  // Il mese del browser può essere diverso da quello della build: si aggiorna dopo il montaggio (voluto).
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setT(temaDelMese()), []);
  return (
    <section className="hb-mese" id="questo-mese" aria-labelledby="hb-mese-titolo" data-testid="tema-del-mese">
      {/* Una striscia compatta: la home resta corta (budget delle schermate nelle prove); il testo lungo va nell'email del mese. */}
      <div className="hb-wrap hb-mese-box">
        <p className="hb-kicker">Questo mese</p>
        <h2 id="hb-mese-titolo" className="hb-mese-titolo">
          {t.titolo}
        </h2>
        <p className="hb-mese-link">
          {t.link.map((l) => (
            <Link key={l.href} href={l.href} prefetch={false}>
              {l.label}
            </Link>
          ))}
        </p>
      </div>
    </section>
  );
}
