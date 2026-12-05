"use client";

import { Plus, X } from "lucide-react";
import { LIMITI_EFSA } from "@/content/benessere";
import { fmt, num, useLocale } from "./memoria";

/**
 * «Sommali» (5/12/2026, «60 miglioramenti» 1.6). Chi prende più prodotti (un multivitaminico e le gocce di vitamina D)
 * spesso non somma le quantità. Qui si scrivono quelle delle etichette, per dose giornaliera, e si confronta il totale
 * con il limite massimo per gli adulti fissato dall'EFSA. Il limite NON è una dose da raggiungere. Bozza da revisione.
 */
type Riga = { nome: string; q: string };
export type Precompilato = { nome: string; q: number };

export function Sommali({ precompilati }: { precompilati: Record<string, Precompilato[]> }) {
  const [s, setS] = useLocale<{ id: string; righe: Riga[] }>("cp-sommali", { id: "vitD", righe: [{ nome: "", q: "" }] });
  const lim = LIMITI_EFSA.find((x) => x.id === s.id) ?? LIMITI_EFSA[0]!;
  const tot = s.righe.reduce((a, r) => a + (Number.isFinite(num(r.q)) ? Math.max(0, num(r.q)) : 0), 0);
  const sopra = tot > lim.limite;
  const pre = precompilati[s.id] ?? [];
  return (
    <div className="ss-box" data-testid="sommali">
      <div className="ss-form">
        <label>
          Sostanza
          <select value={s.id} onChange={(e) => setS({ id: e.target.value, righe: [{ nome: "", q: "" }] })}>
            {LIMITI_EFSA.map((x) => (
              <option key={x.id} value={x.id}>
                {x.nome}
              </option>
            ))}
          </select>
        </label>
      </div>
      <ul className="ss-righe">
        {s.righe.map((r, i) => (
          <li key={i}>
            <input aria-label="Prodotto" value={r.nome} placeholder="Prodotto (per esempio: gocce)" onChange={(e) => setS({ ...s, righe: s.righe.map((x, j) => (j === i ? { ...x, nome: e.target.value } : x)) })} />
            <input
              aria-label={`Quantità al giorno, in ${lim.unita}`}
              inputMode="decimal"
              value={r.q}
              placeholder={lim.unita}
              onChange={(e) => setS({ ...s, righe: s.righe.map((x, j) => (j === i ? { ...x, q: e.target.value } : x)) })}
            />
            <span className="ss-u">{lim.unita}</span>
            <button type="button" aria-label="Togli questa riga" onClick={() => setS({ ...s, righe: s.righe.length > 1 ? s.righe.filter((_, j) => j !== i) : [{ nome: "", q: "" }] })}>
              <X aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <div className="ss-form">
        <button type="button" className="ss-link" onClick={() => setS({ ...s, righe: [...s.righe, { nome: "", q: "" }] })}>
          <Plus aria-hidden /> Aggiungi un prodotto
        </button>
        {pre.length ? (
          <label>
            Oppure scegli dal Market
            <select
              value=""
              onChange={(e) => {
                const p = pre.find((x) => x.nome === e.target.value);
                if (p) setS({ ...s, righe: [...s.righe.filter((x) => x.nome || x.q), { nome: p.nome, q: String(p.q).replace(".", ",") }] });
              }}
            >
              <option value="">Scegli un prodotto</option>
              {pre.map((p) => (
                <option key={p.nome} value={p.nome}>
                  {p.nome} ({fmt(p.q)} {lim.unita})
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>
      <div className={`ss-ris ${sopra ? "ss-ris-alto" : ""}`} aria-live="polite" data-testid="sommali-totale">
        <p>
          In tutto <b>{fmt(tot)} {lim.unita}</b> al giorno. Il limite massimo dell&apos;EFSA per gli adulti è {fmt(lim.limite)} {lim.unita}.
        </p>
        <p>
          {tot === 0
            ? "Scrivi le quantità per dose giornaliera che leggi sulle etichette."
            : sopra
              ? "Sei sopra il limite massimo: parlane con il medico o il farmacista prima di continuare, portando le confezioni."
              : "Sei sotto il limite massimo. Il limite non è una quantità da raggiungere: quanto ti serve lo decide il medico."}
        </p>
        {lim.nota ? <p className="ss-nota">{lim.nota}</p> : null}
      </div>
      <p className="ss-nota">Se il medico ti ha prescritto una dose più alta, vale la sua indicazione. Il conto resta solo su questo telefono.</p>
    </div>
  );
}
