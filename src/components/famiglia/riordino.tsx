"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Repeat } from "lucide-react";
import { api } from "@/components/area/api";
import { getProdottoScaffale } from "@/content/scaffale";

/**
 * Promemoria di riordino (3/12/2026, punto A7). Dal Market si arriva qui con «?riordino=<prodotto>»: la persona sceglie
 * fra quanti giorni le serve di nuovo. L'email, come sempre, dice solo «hai un promemoria»: niente nome del prodotto.
 */
const GIORNI = [30, 60, 90];

function tra(g: number): string {
  const d = new Date();
  d.setDate(d.getDate() + g);
  return d.toISOString().slice(0, 10);
}

export function Riordino({ id, onCreated }: { id: string; onCreated: () => void }) {
  const p = getProdottoScaffale(id);
  const [fatto, setFatto] = useState<number | null>(null);
  const [errore, setErrore] = useState<string | null>(null);
  if (!p) return null;
  async function salva(g: number) {
    setErrore(null);
    try {
      await api("/api/v1/area/promemoria", { method: "POST", body: { kind: "altro", title: `Riordinare ${p!.marca} ${p!.nome}`.slice(0, 80), dueDate: tra(g) } });
      setFatto(g);
      onCreated();
    } catch (e) {
      setErrore(e instanceof Error ? e.message : "Non è stato possibile salvare.");
    }
  }
  return (
    <section className="form-card form-card-accent mt-6" aria-labelledby="riordino-t" data-testid="riordino">
      <h2 id="riordino-t" className="form-card-title flex items-center gap-2">
        <Repeat aria-hidden className="h-5 w-5 text-teal" /> Ricordami di riordinare
      </h2>
      <p className="form-card-text">
        {p.marca} {p.nome}, {p.formato}. Tra quanti giorni ti servirà di nuovo? Ti scriviamo qualche giorno prima.
      </p>
      {fatto ? (
        <p className="mt-3 flex items-center gap-2 font-semibold text-sage-deep" role="status">
          <Check aria-hidden className="h-5 w-5" /> Fatto: ti scriviamo tre giorni prima che passino {fatto} giorni.{" "}
          <Link href={`/market#${p.categoria}`} className="link">
            Torna al Market
          </Link>
        </p>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2">
          {GIORNI.map((g) => (
            <button key={g} type="button" className="btn btn-secondary min-h-11" onClick={() => salva(g)}>
              Tra {g} giorni
            </button>
          ))}
        </div>
      )}
      {errore ? (
        <p role="alert" className="field-error mt-2">
          {errore}
        </p>
      ) : null}
    </section>
  );
}
