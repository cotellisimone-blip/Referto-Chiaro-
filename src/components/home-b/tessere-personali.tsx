"use client";

import { useEffect, useState } from "react";
import { riepilogoPeso, riepilogoSonno, kgTesto, giornoBreve, type VoceDiario } from "@/domain/diari/voci";

/**
 * Tessere personali in home (5/12/2026, «60 miglioramenti», punti 1.2, 3.11 e 3.13).
 *
 * Per chi è entrato, sotto il disegno di esempio compare una riga con il SUO dato: efficienza del sonno delle ultime due
 * settimane, l'ultimo peso, il prossimo promemoria. Per chi non è entrato non compare niente (la scritta «Esempio»
 * resta). Solo numeri del diario, mai giudizi: il sito non dice se un numero va bene. I dati restano nel browser: la
 * home li chiede alle stesse API dell'area personale, con il cookie di sessione.
 */
type Stato = { sonno: string | null; peso: string | null; promemoria: string | null };

let cache: Promise<Stato | null> | null = null;

async function carica(): Promise<Stato | null> {
  const me = await fetch("/api/v1/auth/me", { credentials: "same-origin" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  if (!me?.user) return null;
  const [diari, prom] = await Promise.all([
    fetch("/api/v1/area/diari", { credentials: "same-origin" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    fetch("/api/v1/area/promemoria", { credentials: "same-origin" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
  ]);
  const voci: VoceDiario[] = Array.isArray(diari?.voci) ? diari.voci : [];
  const s = riepilogoSonno(voci, 14);
  const p = riepilogoPeso(voci, 90);
  const oggi = new Date().toISOString().slice(0, 10);
  const prossimo = (Array.isArray(prom?.promemoria) ? prom.promemoria : [])
    .filter((x: { doneAt: string | null; dueDate: string }) => !x.doneAt && x.dueDate >= oggi)
    .sort((a: { dueDate: string }, b: { dueDate: string }) => a.dueDate.localeCompare(b.dueDate))[0] as { title: string; dueDate: string } | undefined;
  return {
    sonno: s.efficienza !== null ? `La tua efficienza del sonno: ${s.efficienza}% (${s.nottiComplete} notti)` : s.notti ? `${s.notti} notti nel tuo diario` : null,
    peso: p.ultimo !== null ? `Il tuo ultimo peso: ${kgTesto(p.ultimo)}${p.al ? `, ${giornoBreve(p.al)}` : ""}` : null,
    promemoria: prossimo ? `Prossimo promemoria: ${prossimo.title}, ${giornoBreve(prossimo.dueDate)}` : null,
  };
}

export function TesseraPersonale({ tipo }: { tipo: keyof Stato }) {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    let vivo = true;
    cache ??= carica();
    void cache.then((s) => vivo && setT(s?.[tipo] ?? null));
    return () => {
      vivo = false;
    };
  }, [tipo]);
  if (!t) return null;
  return (
    <span className="hb-tuo" data-testid={`tessera-tua-${tipo}`}>
      <b>Tuo</b> {t}
    </span>
  );
}
