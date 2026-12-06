"use client";

import { Check } from "lucide-react";
import { oggiIso, useLocale, useOggi } from "./memoria";

/**
 * Un programma di 14 giorni (5/12/2026, «60 miglioramenti» 1.18), sul modello del percorso del sonno: un piccolo gesto
 * al giorno, segnato con un tocco. Resta solo su questo telefono. Il riepilogo finale si può copiare nel tuo diario.
 * Niente email: per i promemoria c'è il calendario del telefono, dalla pagina dei promemoria.
 */
export function Programma14({ chiave, titolo, gesti }: { chiave: string; titolo: string; gesti: string[] }) {
  const [p, setP] = useLocale<{ inizio: string | null; fatti: number[] }>(`cp-programma-${chiave}`, { inizio: null, fatti: [] });
  const adesso = useOggi();
  const oggi = adesso ? oggiIso(adesso) : "";
  const giorno = p.inizio && oggi ? Math.min(14, Math.floor((Date.parse(oggi) - Date.parse(p.inizio)) / 86_400_000) + 1) : 0;
  if (!p.inizio)
    return (
      <div className="ss-box" data-testid={`programma-${chiave}`}>
        <p className="ss-k">{titolo}</p>
        <ol className="ss-gesti">
          {gesti.map((g, i) => (
            <li key={g}>
              <b>Giorni {i * 2 + 1}–{i * 2 + 2}</b> {g}
            </li>
          ))}
        </ol>
        <button type="button" className="ss-btn" disabled={!oggi} onClick={() => setP({ inizio: oggi, fatti: [] })}>
          Comincio oggi
        </button>
        <p className="ss-nota">Resta solo su questo telefono: niente account, niente email.</p>
      </div>
    );
  return (
    <div className="ss-box" data-testid={`programma-${chiave}`}>
      <p className="ss-k">
        {titolo}: giorno {giorno} di 14 · {p.fatti.length} fatti
      </p>
      <ol className="ss-giorni">
        {Array.from({ length: 14 }, (_, i) => i + 1).map((g) => {
          const fatto = p.fatti.includes(g);
          return (
            <li key={g}>
              <button
                type="button"
                aria-pressed={fatto}
                disabled={g > giorno}
                aria-label={`Giorno ${g}: ${gesti[Math.floor((g - 1) / 2)]}`}
                onClick={() => setP({ ...p, fatti: fatto ? p.fatti.filter((x) => x !== g) : [...p.fatti, g] })}
              >
                {fatto ? <Check aria-hidden /> : g}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="ss-oggi">
        <b>Il gesto di oggi:</b> {gesti[Math.floor((Math.max(1, giorno) - 1) / 2)]}
      </p>
      {giorno >= 14 ? <p className="ss-oggi">Fatto: {p.fatti.length} giorni su 14. Se vuoi, scrivilo nel diario o portalo al medico.</p> : null}
      <button type="button" className="ss-link" onClick={() => setP({ inizio: null, fatti: [] })}>
        Ricomincia
      </button>
    </div>
  );
}
