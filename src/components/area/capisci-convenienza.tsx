"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { BadgeCheck, Gift, Loader2, Package, ShieldCheck, Users } from "lucide-react";

/**
 * 2/12/2026 («Battere i concorrenti con prezzo e servizi»): accanto al prezzo di «Capisci» si vede PERCHÉ costa così
 * (piano Famiglia, pacchetto da 3, codice partner), la garanzia sul primo referto e il pacchetto per chi ne ha tanti.
 */
interface ViaQuote {
  via?: "famiglia" | "anno" | "pacchetto" | "partner" | "amico" | "primo" | "standard";
  credits?: number;
  famiglia?: { activeUntil: string; rimasti: number } | null;
  partnerLabel?: string | null;
  pacchetto?: { amount: string; each: string; note: string; label: string } | null;
  garanzia?: string | null;
}

const dateIt = (iso: string) => new Date(iso).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });

export function CapisciVia({ quote }: { quote: ViaQuote }) {
  const rows: { icon: typeof Gift; text: string; testid: string }[] = [];
  if (quote.via === "famiglia" && quote.famiglia)
    rows.push({ icon: Users, testid: "via-famiglia", text: `Incluso nel piano Famiglia: dopo questo te ne restano ${Math.max(0, quote.famiglia.rimasti - 1)}. Piano attivo fino al ${dateIt(quote.famiglia.activeUntil)}.` });
  if (quote.via === "pacchetto") rows.push({ icon: Package, testid: "via-pacchetto", text: `Usi un referto del tuo pacchetto: dopo questo te ne restano ${Math.max(0, (quote.credits ?? 1) - 1)}.` });
  if (quote.via === "anno") rows.push({ icon: Package, testid: "via-anno", text: "Incluso nel tuo anno." });
  if (quote.via === "amico") rows.push({ icon: Gift, testid: "via-amico", text: "Primo referto gratis, grazie all'invito di un amico." });
  if (quote.via === "partner") rows.push({ icon: Gift, testid: "via-partner", text: `Primo referto regalato da ${quote.partnerLabel ?? "un nostro partner"}.` });
  if (quote.garanzia) rows.push({ icon: ShieldCheck, testid: "garanzia-primo", text: quote.garanzia });
  const showPack = quote.pacchetto && (quote.via === "primo" || quote.via === "standard");
  if (!rows.length && !showPack) return null;
  return (
    <div className="mt-4 grid gap-2.5" data-testid="capisci-convenienza">
      {rows.map(({ icon: Icon, text, testid }) => (
        <p key={testid} data-testid={testid} className="flex items-start gap-2.5 rounded-2xl bg-mist px-4 py-3 text-[1.0625rem] leading-snug text-ink">
          <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
          <span>{text}</span>
        </p>
      ))}
      {showPack && quote.pacchetto ? (
        <p className="text-[1.0625rem] leading-snug text-ink-soft" data-testid="pacchetto-invito">
          Fai esami spesso?{" "}
          <Link href="/area-personale/acquisti" className="link font-semibold">
            {quote.pacchetto.label}
          </Link>
          : {quote.pacchetto.each} a referto.
        </p>
      ) : null}
    </div>
  );
}

/** «Hai un codice?»: il codice di un medico, di una farmacia o di un'azienda partner regala il primo referto. */
export function PartnerCodeField({ applied, error, onApply }: { applied: string | null; error: "non-valido" | "gia-usato" | null; onApply: (code: string) => Promise<void> }) {
  const id = useId();
  const [open, setOpen] = useState(Boolean(error));
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  if (applied)
    return (
      <p className="mt-3 flex items-center gap-2 text-[1.0625rem] font-semibold text-sage-deep" data-testid="codice-applicato">
        <BadgeCheck aria-hidden className="h-5 w-5" /> Codice applicato.
      </p>
    );
  if (!open)
    return (
      <button type="button" className="link mt-3 inline-flex min-h-11 items-center font-semibold" onClick={() => setOpen(true)} data-testid="codice-apri">
        Hai un codice di un amico, di un medico o di una farmacia?
      </button>
    );
  return (
    <form
      className="mt-3"
      data-testid="codice-form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!value.trim()) return;
        setBusy(true);
        try {
          await onApply(value.trim());
        } finally {
          setBusy(false);
        }
      }}
    >
      <label htmlFor={id} className="block text-[1.0625rem] font-semibold text-ink">
        Codice
      </label>
      <div className="mt-2 flex gap-2">
        <input id={id} className="field-input min-w-0 flex-1 uppercase" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" maxLength={32} placeholder="Es. FARMACIA-PROVA" />
        <button type="submit" className="btn btn-secondary" disabled={busy || !value.trim()}>
          {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null}
          Usa
        </button>
      </div>
      {error ? (
        <p role="alert" className="field-error mt-2">
          {error === "non-valido" ? "Questo codice non esiste. Controlla come è scritto sulla cartolina." : "Il codice vale solo per il primo referto, e tu lo hai già usato."}
        </p>
      ) : null}
    </form>
  );
}
