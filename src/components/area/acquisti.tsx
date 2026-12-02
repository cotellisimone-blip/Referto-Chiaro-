"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, Loader2, Package, Users } from "lucide-react";
import { api } from "./api";

interface Ent {
  credits: number;
  famiglia: { activeUntil: string; rimasti: number; limit: number; used: number } | null;
}

const dateIt = (iso: string) => new Date(iso).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });

/**
 * 2/12/2026 («Battere i concorrenti», P1 e P2): che cosa hai già (referti del pacchetto, piano Famiglia) e i due acquisti.
 * Nessun rinnovo automatico: si paga una volta, come ogni altro ordine (simulato in questa versione).
 */
export function Acquisti({ pacchetto, famiglia }: { pacchetto: { amount: string; each: string; note: string; label: string } | null; famiglia: { anno: string; mese: string; includes: string[]; mensile: string } | null }) {
  const router = useRouter();
  const [ent, setEnt] = useState<Ent | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Ent>("/api/v1/area/acquisti").then(setEnt).catch(() => setEnt({ credits: 0, famiglia: null }));
  }, []);

  async function buy(prodotto: "pacchetto3" | "famiglia-anno" | "famiglia-mese") {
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
