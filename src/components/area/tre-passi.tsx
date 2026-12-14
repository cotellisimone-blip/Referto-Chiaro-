"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { api } from "./api";

/**
 * 5/12/2026 (punto 14 dei «20 punti»): dopo il report, tre passi che trasformano un acquisto in un'abitudine:
 * un familiare, un promemoria, un diario. Ogni passo si spunta da solo quando è fatto (conteggi dal server).
 */
const PASSI = [
  { k: "familiari", titolo: "Aggiungi un familiare", testo: "Tieni anche i referti di un genitore, separati dai tuoi.", href: "/area-personale/famiglia" },
  { k: "promemoria", titolo: "Metti il promemoria", testo: "Ti avvisiamo quando è ora di rifare gli esami.", href: "/area-personale/promemoria" },
  { k: "diari", titolo: "Prova un diario", testo: "Pressione, glicemia, sonno: i numeri della settimana, pronti per il medico.", href: "/area-personale/diari" },
] as const;

type Stato = Record<(typeof PASSI)[number]["k"], number>;

export function TrePassi() {
  const [s, setS] = useState<Stato | null>(null);
  useEffect(() => {
    api<Stato>("/api/v1/area/tre-passi").then(setS).catch(() => setS(null));
  }, []);
  if (!s) return null;
  const fatti = PASSI.filter((p) => s[p.k] > 0).length;
  if (fatti === PASSI.length) return null;
  return (
    <section className="side-card" aria-labelledby="tre-passi-titolo" data-testid="tre-passi">
      <h2 id="tre-passi-titolo" className="side-card-title">
        Ora, tre passi per non perderti nulla
      </h2>
      <p className="mt-1 text-base text-muted">{fatti} di 3 fatti</p>
      <ol className="mt-3 space-y-2">
        {PASSI.map((p, i) => {
          const ok = s[p.k] > 0;
          return (
            <li key={p.k}>
              <Link href={p.href} className="flex min-h-14 items-start gap-3 rounded-[var(--radius-md)] p-2 no-underline hover:bg-mist">
                <span aria-hidden className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-base font-bold ${ok ? "bg-teal text-paper" : "border border-line text-ink"}`}>
                  {ok ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block font-bold ${ok ? "text-muted line-through" : "text-ink"}`}>
                    {p.titolo}
                    {ok ? <span className="sr-only"> (fatto)</span> : null}
                  </span>
                  <span className="block text-base text-ink-soft">{p.testo}</span>
                </span>
                {ok ? null : <ArrowRight aria-hidden className="mt-1 h-5 w-5 shrink-0 text-teal" />}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
