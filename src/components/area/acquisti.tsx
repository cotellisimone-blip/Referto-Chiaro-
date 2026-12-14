"use client";

import Link from "next/link";
import { whatsappHref } from "@/components/ui/condividi-whatsapp";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, CalendarHeart, Check, Copy, Gift, Loader2, MessageCircle, Package, Users } from "lucide-react";
import { api } from "./api";

interface Ent {
  credits: number;
  famiglia: { activeUntil: string; rimasti: number; limit: number; used: number } | null;
  anno?: { activeUntil: string; rimasti: number; limit: number; used: number } | null;
  regali?: { code: string; referti: number; createdAt: string; usato: boolean }[];
  invito?: { code: string; premiati: number; premiAnno: number } | null;
}

type Prodotto = "pacchetto3" | "famiglia-anno" | "famiglia-mese" | "regalo3" | "anno-persona";

const dateIt = (iso: string) => new Date(iso).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });

/**
 * 2/12/2026 («Battere i concorrenti», P1 e P2): che cosa hai già (referti del pacchetto, piano Famiglia) e i due acquisti.
 * Nessun rinnovo automatico: si paga una volta, come ogni altro ordine (simulato in questa versione).
 */
export function Acquisti({
  pacchetto,
  famiglia,
  anno = null,
  regalo = null,
}: {
  pacchetto: { amount: string; each: string; note: string; label: string } | null;
  famiglia: { anno: string; mese: string; includes: string[]; mensile: string } | null;
  /** 3/12/2026: «Il tuo anno» (una persona, prezzo basso, nessun rinnovo). */
  anno?: { amount: string; note: string } | null;
  /** 3/12/2026: il regalo di tre referti (prezzo del pacchetto). */
  regalo?: { amount: string } | null;
}) {
  const router = useRouter();
  const [ent, setEnt] = useState<Ent | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Ent>("/api/v1/area/acquisti").then(setEnt).catch(() => setEnt({ credits: 0, famiglia: null }));
  }, []);

  const [codice, setCodice] = useState("");
  const [riscatto, setRiscatto] = useState<{ ok: boolean; text: string } | null>(null);
  const [copiato, setCopiato] = useState<string | null>(null);

  async function usaRegalo(e: React.FormEvent) {
    e.preventDefault();
    setRiscatto(null);
    try {
      const r = await api<{ referti: number }>("/api/v1/area/regali", { method: "POST", body: { codice } });
      setRiscatto({ ok: true, text: `Fatto: ${r.referti} referti spiegati aggiunti ai tuoi. Non scadono.` });
      setCodice("");
      api<Ent>("/api/v1/area/acquisti").then(setEnt).catch(() => undefined);
    } catch (err) {
      setRiscatto({ ok: false, text: err instanceof Error ? err.message : "Codice non valido." });
    }
  }

  async function copia(t: string) {
    try {
      await navigator.clipboard.writeText(t);
      setCopiato(t);
    } catch {
      setCopiato(null);
    }
  }

  async function buy(prodotto: Prodotto) {
    setBusy(prodotto);
    setError(null);
    try {
      const r = await api<{ checkoutUrl: string }>("/api/v1/area/acquisti", { method: "POST", body: { prodotto } });
      if (r.checkoutUrl.startsWith("/")) router.push(r.checkoutUrl);
      else window.location.assign(r.checkoutUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Errore imprevisto.");
      setBusy(null);
    }
  }

  return (
    <div className="max-w-3xl">
      <Link href="/area-personale" className="back-link">
        <ArrowLeft aria-hidden /> Il tuo spazio
      </Link>
      <h1 className="area-title mt-3">Paga meno, se fai esami spesso.</h1>
      <p className="area-lead">Si paga una volta. Nessun rinnovo automatico: alla scadenza scegli tu se continuare.</p>

      <section aria-labelledby="hai-gia" className="card mt-6 p-5 sm:p-7" data-testid="hai-gia">
        <h2 id="hai-gia" className="area-h2">
          Che cosa hai già
        </h2>
        {!ent ? (
          <div className="mt-3 h-12 animate-pulse rounded-xl bg-mist" aria-busy="true" />
        ) : (
          <ul className="mt-3 grid gap-2 text-[1.0625rem] text-ink">
            <li data-testid="crediti">
              <b>Referti del pacchetto:</b> {ent.credits === 0 ? "nessuno" : ent.credits === 1 ? "1 da usare" : `${ent.credits} da usare`}
            </li>
            {ent.anno ? (
              <li data-testid="anno-stato">
                <b>Il tuo anno:</b> attivo fino al {dateIt(ent.anno.activeUntil)}, {ent.anno.rimasti} referti ancora inclusi
              </li>
            ) : null}
            <li data-testid="famiglia-stato">
              <b>Piano Famiglia:</b>{" "}
              {ent.famiglia ? `attivo fino al ${dateIt(ent.famiglia.activeUntil)}, ${ent.famiglia.rimasti} referti ancora inclusi` : "non attivo"}
            </li>
          </ul>
        )}
      </section>

      {error ? (
        <p role="alert" className="field-error mt-4">
          {error}
        </p>
      ) : null}

      {anno ? (
        <section id="anno" aria-labelledby="acq-anno" className="form-card form-card-accent mt-6 scroll-mt-24" data-testid="acquista-anno">
          <p className="flex items-center gap-2.5">
            <CalendarHeart aria-hidden className="h-6 w-6 text-teal" />
            <span id="acq-anno" className="form-card-title">
              Il tuo anno
            </span>
          </p>
          <p className="mt-2 text-[1.0625rem] text-ink-soft">{anno.note}</p>
          <button type="button" className="btn btn-primary btn-lg mt-5 w-full sm:w-auto" disabled={busy !== null} onClick={() => buy("anno-persona")} data-testid="compra-anno">
            {busy === "anno-persona" ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null}
            Un anno per te · {anno.amount}
          </button>
        </section>
      ) : null}

      {regalo ? (
        <section id="regala" aria-labelledby="acq-regalo" className="form-card mt-6 scroll-mt-24" data-testid="acquista-regalo">
          <p className="flex items-center gap-2.5">
            <Gift aria-hidden className="h-6 w-6 text-teal" />
            <span id="acq-regalo" className="form-card-title">
              Regala tre referti spiegati
            </span>
          </p>
          <p className="mt-2 text-[1.0625rem] text-ink-soft">Dopo il pagamento trovi qui sotto un codice da dare a chi vuoi. Lo usa nel suo spazio, gratis per lui o per lei, e i referti non scadono.</p>
          <button type="button" className="btn btn-primary btn-lg mt-5 w-full sm:w-auto" disabled={busy !== null} onClick={() => buy("regalo3")} data-testid="compra-regalo">
            {busy === "regalo3" ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null}
            Regala · {regalo.amount}
          </button>
          {ent?.regali?.length ? (
            <ul className="mt-5 grid gap-2" data-testid="miei-regali">
              {ent.regali.map((r) => (
                <li key={r.code} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-mist px-4 py-3">
                  <span>
                    <b className="font-mono text-[1.0625rem] tracking-wider">{r.code}</b>
                    <span className="block text-base text-muted">{r.usato ? "Già usato" : `${r.referti} referti, da regalare`}</span>
                  </span>
                  {!r.usato ? (
                    <button type="button" className="btn btn-secondary min-h-11" onClick={() => copia(r.code)}>
                      <Copy aria-hidden className="h-4 w-4" /> {copiato === r.code ? "Copiato" : "Copia"}
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      <section aria-labelledby="usa-regalo" className="card mt-6 p-5 sm:p-7" data-testid="usa-regalo">
        <h2 id="usa-regalo" className="area-h2">
          Hai ricevuto un codice regalo?
        </h2>
        <form className="mt-3 flex flex-wrap items-end gap-3" onSubmit={usaRegalo}>
          <label className="grid min-w-0 flex-1 gap-1 text-[1.0625rem] font-semibold text-ink">
            Codice
            <input className="input font-mono uppercase" value={codice} onChange={(e) => setCodice(e.target.value)} placeholder="REGALO-XXXX-XXXX" maxLength={40} autoComplete="off" data-testid="codice-regalo" />
          </label>
          <button type="submit" className="btn btn-primary min-h-12" disabled={codice.trim().length < 6} data-testid="usa-regalo-invia">
            Usa il codice
          </button>
        </form>
        {riscatto ? (
          <p role={riscatto.ok ? "status" : "alert"} className={`mt-3 text-[1.0625rem] ${riscatto.ok ? "text-sage-deep" : "field-error"}`} data-testid="regalo-esito">
            {riscatto.text}
          </p>
        ) : null}
      </section>

      {ent?.invito ? (
        <section aria-labelledby="invita" className="card mt-6 p-5 sm:p-7" data-testid="invita-amico">
          <h2 id="invita" className="area-h2">
            Invita un amico
          </h2>
          <p className="mt-2 text-[1.0625rem] text-ink-soft">
            Chi usa il tuo codice ha il primo referto spiegato gratis. Tu ricevi un referto in regalo, fino a {ent.invito.premiAnno} l&apos;anno. Non sapremo
            mai dirti chi l&apos;ha usato: solo quanti referti hai ricevuto.
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-3">
            <b className="rounded-2xl bg-mist px-4 py-3 font-mono text-[1.25rem] tracking-wider" data-testid="codice-invito">
              {ent.invito.code}
            </b>
            <button type="button" className="btn btn-secondary min-h-11" onClick={() => copia(ent.invito!.code)}>
              <Copy aria-hidden className="h-4 w-4" /> {copiato === ent.invito.code ? "Copiato" : "Copia"}
            </button>
            {/* 5/12/2026 (punto 15 dei «20 punti»): l'invito parte da WhatsApp con un tocco. */}
            <a
              href={whatsappHref(`Ti regalo il primo referto spiegato in parole semplici con Cura Privata. Quando entri, usa il codice ${ent.invito.code}.`, typeof window === "undefined" ? undefined : `${window.location.origin}/lettura-referti`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary min-h-11"
              data-testid="invito-whatsapp"
              data-track="condividi-wa"
            >
              <MessageCircle aria-hidden className="h-4 w-4" /> Manda su WhatsApp
            </a>
          </p>
          <p className="mt-3 text-base text-muted">Referti ricevuti quest&apos;anno: {ent.invito.premiati} su {ent.invito.premiAnno}.</p>
        </section>
      ) : null}

      {famiglia ? (
        <section aria-labelledby="acq-famiglia" className="form-card form-card-accent mt-6" data-testid="acquista-famiglia">
          <p className="flex items-center gap-2.5">
            <Users aria-hidden className="h-6 w-6 text-teal" />
            <span id="acq-famiglia" className="form-card-title">
              Piano Famiglia
            </span>
          </p>
          <p className="mt-2 text-[1.0625rem] text-ink-soft">Per te e fino a cinque familiari, anche un genitore che segui da lontano.</p>
          <ul className="check-list mt-4">
            {famiglia.includes.map((x) => (
              <li key={x}>
                <span aria-hidden className="check-dot">
                  <Check />
                </span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button type="button" className="btn btn-primary btn-lg btn-wrap" disabled={busy !== null} onClick={() => buy("famiglia-anno")} data-testid="compra-famiglia-anno">
              {busy === "famiglia-anno" ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null}
              Un anno · {famiglia.anno}
            </button>
            <button type="button" className="btn btn-secondary btn-lg btn-wrap" disabled={busy !== null} onClick={() => buy("famiglia-mese")} data-testid="compra-famiglia-mese">
              {busy === "famiglia-mese" ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null}
              Un mese · {famiglia.mese}
            </button>
          </div>
          <p className="mt-3 text-base text-muted">L&apos;anno costa {famiglia.mensile}. Se il piano è già attivo, il nuovo periodo si aggiunge alla scadenza.</p>
        </section>
      ) : null}

      {pacchetto ? (
        <section aria-labelledby="acq-pacchetto" className="form-card mt-6" data-testid="acquista-pacchetto">
          <p className="flex items-center gap-2.5">
            <Package aria-hidden className="h-6 w-6 text-teal" />
            <span id="acq-pacchetto" className="form-card-title">
              Pacchetto da 3 referti
            </span>
          </p>
          <p className="mt-2 text-[1.0625rem] text-ink-soft">{pacchetto.note}</p>
          <button type="button" className="btn btn-primary btn-lg mt-5 w-full sm:w-auto" disabled={busy !== null} onClick={() => buy("pacchetto3")} data-testid="compra-pacchetto">
            {busy === "pacchetto3" ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null}
            Compra il pacchetto · {pacchetto.amount}
          </button>
        </section>
      ) : null}
      <p className="mt-6 text-base text-muted">In questa versione dimostrativa nessun pagamento è reale.</p>
    </div>
  );
}
