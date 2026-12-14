"use client";

import Link from "next/link";
import { useState } from "react";
import { BellRing, CalendarHeart, Check, Loader2 } from "lucide-react";
import { api } from "./api";

/**
 * «Quando rifai questo esame?» (3/12/2026, punti B2 e B3 della lista «più vendibile», sì di Simone a tutto).
 * La data la sceglie la persona, perché gliel'ha detta il medico: noi non suggeriamo MAI quando ripetere un esame
 * (src/domain/famiglia/promemoria.ts). L'email arriva tre giorni prima, senza dettagli sanitari.
 * Sotto, una riga sul secondo referto: lo mettiamo accanto a questo, nei numeri nel tempo.
 */
const SCELTE = [
  { mesi: 3, l: "Tra 3 mesi" },
  { mesi: 6, l: "Tra 6 mesi" },
  { mesi: 12, l: "Tra un anno" },
];

function traMesi(m: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() + m);
  return d.toISOString().slice(0, 10);
}

const dataIt = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });

export function ProssimoControllo({ titolo, anno }: { titolo: string; anno?: string | null }) {
  const [data, setData] = useState("");
  const [busy, setBusy] = useState(false);
  const [fatto, setFatto] = useState<string | null>(null);
  const [errore, setErrore] = useState<string | null>(null);

  async function salva(due: string) {
    if (!due) return;
    setBusy(true);
    setErrore(null);
    try {
      await api("/api/v1/area/promemoria", { method: "POST", body: { kind: "controllo", title: `Rifare: ${titolo}`.slice(0, 80), dueDate: due } });
      setFatto(due);
    } catch (e) {
      setErrore(e instanceof Error ? e.message : "Non è stato possibile salvare.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="form-card" data-testid="prossimo-controllo">
      <h2 className="form-card-title flex items-center gap-2">
        <BellRing aria-hidden className="h-5 w-5 text-teal" /> Quando rifai questo esame?
      </h2>
      {fatto ? (
        <p className="mt-3 flex items-start gap-2 text-[1.0625rem] font-semibold text-sage-deep" role="status" data-testid="prossimo-controllo-fatto">
          <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0" /> Fatto: ti avvisiamo tre giorni prima del {dataIt(fatto)}.
        </p>
      ) : (
        <>
          <p className="form-card-text">Se il medico ti ha detto quando ripeterlo, segnalo qui. Ti scriviamo tre giorni prima, senza dettagli sanitari nell&apos;email.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {SCELTE.map((s) => (
              <button key={s.mesi} type="button" className="btn btn-secondary min-h-11" disabled={busy} onClick={() => salva(traMesi(s.mesi))}>
                {s.l}
              </button>
            ))}
          </div>
          <form
            className="mt-3 flex flex-wrap items-end gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              void salva(data);
            }}
          >
            <label className="grid min-w-0 flex-1 gap-1 text-base font-semibold text-ink">
              Oppure scegli il giorno
              <input type="date" className="input" value={data} onChange={(e) => setData(e.target.value)} />
            </label>
            <button type="submit" className="btn btn-primary min-h-11" disabled={busy || !data}>
              {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null} Salva
            </button>
          </form>
          {errore ? (
            <p role="alert" className="field-error mt-2">
              {errore}
            </p>
          ) : null}
        </>
      )}
      <p className="mt-4 flex items-start gap-2 text-base leading-snug text-ink-soft" data-testid="secondo-referto">
        <CalendarHeart aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
        <span>
          Al prossimo referto lo mettiamo accanto a questo, nei <Link href="/area-personale/nel-tempo" className="link font-semibold">numeri nel tempo</Link>.
          {anno ? (
            <>
              {" "}
              Fai esami spesso? <Link href="/area-personale/acquisti#anno" className="link font-semibold">Il tuo anno</Link>: {anno}.
            </>
          ) : null}
        </span>
      </p>
    </div>
  );
}
