"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Star } from "lucide-react";
import { api } from "@/components/area/api";

/**
 * 5/12/2026 (punto 16 dei «20 punti»): la recensione, in un passo solo. Voto grande e toccabile, due righe, il permesso
 * di pubblicare chiesto a parte (spento di base). Nessun dato sanitario richiesto: lo diciamo prima del campo.
 */
export function ScriviRecensione() {
  const [stato, setStato] = useState<{ puoScrivere: boolean; mia: { stelle: number; testo: string } | null; demo: boolean } | null>(null);
  const [stelle, setStelle] = useState(0);
  const [testo, setTesto] = useState("");
  const [nome, setNome] = useState("");
  const [pubblicabile, setPubblicabile] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fatto, setFatto] = useState(false);
  const [errore, setErrore] = useState<string | null>(null);

  useEffect(() => {
    api<typeof stato>("/api/v1/area/recensione").then(setStato).catch(() => setStato({ puoScrivere: false, mia: null, demo: false }));
  }, []);

  async function invia(e: React.FormEvent) {
    e.preventDefault();
    setErrore(null);
    if (!stelle) return setErrore("Scegli un voto, da una a cinque stelle.");
    if (testo.trim().length < 10) return setErrore("Scrivi almeno una frase (dieci caratteri).");
    setBusy(true);
    try {
      await api("/api/v1/area/recensione", { method: "POST", body: { stelle, testo: testo.trim(), nome: nome.trim() || null, pubblicabile } });
      setFatto(true);
    } catch (err) {
      setErrore(err instanceof Error ? err.message : "Non siamo riusciti a salvare. Riprova tra poco.");
    } finally {
      setBusy(false);
    }
  }

  if (!stato) return <div className="h-64 animate-pulse rounded-2xl bg-mist" aria-busy="true" />;
  return (
    <div className="max-w-2xl">
      <h1 className="area-title">Com&apos;è andata?</h1>
      <p className="area-lead mt-3">Bastano un voto e due righe. Ci aiutano a migliorare e aiutano chi arriva dopo di te a decidere.</p>
      {fatto || stato.mia ? (
        <div role="status" className="field-ok mt-8" data-testid="recensione-grazie">
          <p className="field-ok-title">Grazie, l&apos;abbiamo ricevuta.</p>
          <p className="mt-1">{stato.demo ? "Questa è la versione di prova: non abbiamo salvato nulla." : pubblicabile || stato.mia ? "La leggiamo e, se ci hai dato il permesso, la pubblichiamo con il tuo nome di battesimo." : "Resta a noi: non la pubblichiamo."}</p>
          <Link href="/area-personale" className="link mt-3 inline-flex min-h-11 items-center">
            Torna ai tuoi referti
          </Link>
        </div>
      ) : !stato.puoScrivere ? (
        <p className="lead mt-8">Puoi lasciare la tua opinione dopo aver ricevuto la spiegazione del tuo primo referto.</p>
      ) : (
        <form onSubmit={invia} className="form-card mt-8" data-testid="recensione-form">
          <fieldset>
            <legend className="form-card-title">Il tuo voto</legend>
            <div className="mt-3 flex gap-1" role="radiogroup" aria-label="Voto, da una a cinque stelle">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={stelle === n} aria-label={`${n} ${n === 1 ? "stella" : "stelle"}`} onClick={() => setStelle(n)} className="inline-flex h-14 w-14 items-center justify-center rounded-full hover:bg-mist">
                  <Star aria-hidden className={`h-9 w-9 ${n <= stelle ? "fill-[var(--color-teal)] text-teal" : "text-muted"}`} />
                </button>
              ))}
            </div>
          </fieldset>
          <label htmlFor="rec-testo" className="field-label mt-6 block">
            Che cosa ti è stato utile, o che cosa miglioreresti?
          </label>
          <p id="rec-nota" className="mt-1 text-base text-muted">
            Per favore non scrivere esami, valori o malattie: le recensioni possono finire sul sito.
          </p>
          <textarea id="rec-testo" aria-describedby="rec-nota" value={testo} onChange={(e) => setTesto(e.target.value)} maxLength={600} rows={4} className="field-input mt-2 w-full" />
          <label htmlFor="rec-nome" className="field-label mt-5 block">
            Il tuo nome di battesimo (facoltativo)
          </label>
          <input id="rec-nome" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={40} autoComplete="given-name" className="field-input mt-2 w-full" />
          <label className="mt-5 flex cursor-pointer items-start gap-3 text-[1.0625rem] text-ink-soft">
            <input type="checkbox" checked={pubblicabile} onChange={(e) => setPubblicabile(e.target.checked)} className="mt-1 h-6 w-6 shrink-0 cursor-pointer accent-[var(--color-teal)]" />
            <span>Potete pubblicarla sul sito, con il mio nome di battesimo e il mese. Prima la leggete voi.</span>
          </label>
          {errore ? (
            <p role="alert" className="field-error mt-4">
              {errore}
            </p>
          ) : null}
          <button type="submit" className="btn btn-primary btn-lg mt-6 w-full sm:w-auto" disabled={busy}>
            {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null} Invia
          </button>
        </form>
      )}
    </div>
  );
}
