"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Due minuti di respiro guidato (5/12/2026, «60 miglioramenti» 1.16): 4 secondi dentro, 6 fuori. Un esercizio di
 * rilassamento, non una cura. Con il movimento ridotto il cerchio non si muove e restano le parole.
 */
const DENTRO = 4;
const FUORI = 6;
const DURATA = 120;

export function Respiro() {
  const [on, setOn] = useState(false);
  const [t, setT] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (!on) return;
    timer.current = setInterval(() => setT((x) => x + 1), 1000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [on]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fine dei due minuti
    if (t >= DURATA) setOn(false);
  }, [t]);
  const ciclo = t % (DENTRO + FUORI);
  const dentro = ciclo < DENTRO;
  const resta = DURATA - t;
  return (
    <div className="ss-box ss-resp" data-testid="respiro">
      <div className={`ss-resp-c${on ? (dentro ? " is-in" : " is-out") : ""}`} aria-hidden="true" />
      <p className="ss-resp-t" aria-live="polite">
        {!on && t === 0 ? "Siediti comodo. Quando vuoi, premi «Comincia»." : !on && t >= DURATA ? "Fatto. Come va adesso?" : !on ? "In pausa." : dentro ? `Inspira dal naso… ${DENTRO - ciclo}` : `Espira piano dalla bocca… ${DENTRO + FUORI - ciclo}`}
      </p>
      <p className="ss-nota">
        {Math.floor(resta / 60)}:{String(resta % 60).padStart(2, "0")} rimasti · 4 secondi dentro, 6 fuori
      </p>
      <div className="ss-form">
        <button
          type="button"
          className="ss-btn"
          onClick={() => {
            if (t >= DURATA) setT(0);
            setOn(!on);
          }}
          data-testid="respiro-via"
        >
          {on ? <Pause aria-hidden /> : <Play aria-hidden />} {on ? "Pausa" : t > 0 && t < DURATA ? "Riprendi" : "Comincia"}
        </button>
      </div>
      <p className="ss-nota">Se ti gira la testa, torna a respirare normalmente. È un esercizio di rilassamento: non sostituisce l&apos;aiuto di un medico o di uno psicologo.</p>
    </div>
  );
}
