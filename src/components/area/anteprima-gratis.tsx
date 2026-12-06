"use client";

import { useEffect } from "react";
import Link from "next/link";
import { track } from "@/components/site/track";
import { ArrowDown, ArrowUp, Gift, Lock, Minus } from "lucide-react";
import type { Anteprima } from "@/domain/reporting/anteprima";

/**
 * 5/12/2026 (punto 7 dei «20 punti»): prima di pagare, due valori già spiegati e il conto di quanti stanno dentro o
 * fuori dall'intervallo stampato. Parole neutre: «dentro», «sopra», «sotto» l'intervallo del laboratorio, mai giudizi.
 */
const POS = {
  inside: { label: "Dentro l'intervallo del laboratorio", Icon: Minus, cls: "text-teal" },
  "above-range": { label: "Sopra l'intervallo del laboratorio", Icon: ArrowUp, cls: "text-warn" },
  "below-range": { label: "Sotto l'intervallo del laboratorio", Icon: ArrowDown, cls: "text-warn" },
  "not-comparable": { label: "Non confrontabile con l'intervallo stampato", Icon: Minus, cls: "text-muted" },
} as const;

export function AnteprimaGratis({ anteprima: a, className = "" }: { anteprima: Anteprima; className?: string }) {
  useEffect(() => track("anteprima-vista"), []);
  return (
    <section aria-labelledby="anteprima-titolo" className={`max-w-[42rem] rounded-[var(--radius-lg)] border border-line bg-paper p-5 sm:p-6 ${className}`} data-testid="anteprima-gratis">
      <h2 id="anteprima-titolo" className="flex items-center gap-2 text-lg font-extrabold text-ink">
        <Gift aria-hidden className="h-5 w-5 text-teal" /> Gratis, già adesso
      </h2>
      <p className="mt-2 text-[1.0625rem] text-ink-soft" data-testid="anteprima-conto">
        Su {a.confermati} {a.confermati === 1 ? "valore confermato" : "valori confermati"}: {a.dentro} dentro l&apos;intervallo stampato dal laboratorio, {a.fuori} fuori
        {a.nonConfrontabili ? `, ${a.nonConfrontabili} non confrontabili` : ""}. Non è un giudizio: che cosa conta per te lo dice il medico.
      </p>
      <ul className="mt-4 space-y-3">
        {a.voci.map((v) => {
          const p = POS[v.posizione];
          return (
            <li key={`${v.nome}-${v.valore}`} className="rounded-[var(--radius-md)] bg-mist p-4">
              <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="font-bold text-ink">{v.nome}</span>
                <span className="stat-num text-xl text-ink">
                  {v.valore}
                  {v.unita ? <span className="ml-1 text-base font-normal text-muted">{v.unita}</span> : null}
                </span>
              </p>
              <p className={`mt-1 flex items-start gap-1.5 text-base font-semibold ${p.cls}`}>
                <p.Icon aria-hidden className="mt-1 h-4 w-4 shrink-0" />
                <span>
                  {p.label}
                  {v.intervallo ? <span className="block font-normal text-muted">Intervallo stampato: {v.intervallo}</span> : null}
                </span>
              </p>
              {v.cheCosaMisura ? <p className="mt-2 text-base text-ink-soft">{v.cheCosaMisura}</p> : null}
              {v.paginaValore || v.guida ? (
                <p className="mt-1 text-base">
                  <Link prefetch={false} href={v.paginaValore ?? v.guida!} className="link" target="_blank">
                    {v.paginaValore ? "Che cosa considera il medico" : "La guida all'esame"}
                  </Link>
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
      {a.altri > 0 ? (
        <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-base text-ink-soft">
          <Lock aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
          Nel report: la spiegazione di tutti i {a.confermati} valori, uno per uno, le domande da fare al medico e il foglio da stampare.
        </p>
      ) : null}
    </section>
  );
}
