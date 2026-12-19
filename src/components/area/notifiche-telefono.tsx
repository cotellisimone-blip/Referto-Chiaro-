"use client";

import { useEffect, useState } from "react";
import { BellRing, Check, HardDriveDownload, Loader2 } from "lucide-react";
import { api } from "./api";
import { accendiNotifiche, avvisaPromemoriaVicini, copiaAccesa, impostaCopia, notificheSupportate, spegniNotifiche, swSupportato } from "@/lib/app-telefono";
import { todayIso, type Promemoria } from "@/domain/famiglia/promemoria";

/**
 * 19/12/2026 (punto 6, lo spazio personale come app): «Avvisami sul telefono». Senza chiavi sul server la notifica
 * arriva quando si apre l'app; con le chiavi anche ad app chiusa. In entrambi i casi il testo non dice che cosa.
 */
type Stato = "?" | "no" | "spente" | "accese" | "negate";

function statoAttuale(): Stato {
  if (!notificheSupportate()) return "no";
  return Notification.permission === "granted" ? "accese" : Notification.permission === "denied" ? "negate" : "spente";
}

export function NotificheTelefono({ inImpostazioni = false }: { inImpostazioni?: boolean }) {
  const [stato, setStato] = useState<Stato>("?");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    const s = statoAttuale();
    // Il permesso delle notifiche si legge solo nel browser, dopo il montaggio.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStato(s);
    if (s === "accese")
      api<{ promemoria: Promemoria[] }>("/api/v1/area/promemoria")
        .then((r) => avvisaPromemoriaVicini(r.promemoria.filter((p) => !p.doneAt), todayIso()))
        .catch(() => 0);
  }, []);

  async function accendi() {
    setBusy(true);
    const r = await accendiNotifiche();
    setBusy(false);
    setStato(statoAttuale());
    setMsg(
      r === "server"
        ? "Fatto: ti avvisiamo sul telefono tre giorni prima di ogni promemoria, anche ad app chiusa."
        : r === "locale"
          ? "Fatto: ti avvisiamo sul telefono quando apri Cura Privata e un promemoria è vicino."
          : r === "negato"
            ? "Il telefono ha detto no. Puoi cambiare idea dalle impostazioni del browser, alla voce Notifiche."
            : "Questo browser non permette le notifiche. Ti avvisiamo comunque per email.",
    );
  }

  async function spegni() {
    setBusy(true);
    await spegniNotifiche();
    setBusy(false);
    setMsg("Notifiche dal server spente. Per toglierle del tutto: impostazioni del browser, voce Notifiche.");
  }

  if (stato === "?" || (stato === "no" && !inImpostazioni)) return null;
  return (
    <div className={inImpostazioni ? "mt-4" : "mt-5 border-t border-line pt-4"} data-testid="notifiche-telefono">
      {stato === "accese" ? (
        <p className="flex items-start gap-2 text-[1.0625rem] font-semibold text-sage-deep">
          <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0" /> Le notifiche sul telefono sono accese.
        </p>
      ) : stato === "negate" ? (
        <p className="form-card-text">Le notifiche sono bloccate per questo sito. Si riaccendono dalle impostazioni del browser, alla voce Notifiche.</p>
      ) : stato === "no" ? (
        <p className="form-card-text">Questo browser non permette le notifiche. Ti avvisiamo per email.</p>
      ) : (
        <>
          <p className="form-card-text">Oltre all&apos;email, un avviso sul telefono. Dice solo che hai un promemoria e quando, mai che cosa.</p>
          <button type="button" className="btn btn-secondary mt-3" onClick={() => void accendi()} disabled={busy} data-testid="notifiche-accendi">
            {busy ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : <BellRing aria-hidden className="h-5 w-5" />} Avvisami sul telefono
          </button>
        </>
      )}
      {inImpostazioni && stato === "accese" ? (
        <button type="button" className="btn btn-ghost mt-2" onClick={() => void spegni()} disabled={busy}>
          Spegni le notifiche dal server
        </button>
      ) : null}
      {msg ? (
        <p className="mt-2 text-[1rem] text-ink-soft" role="status">
          {msg}
        </p>
      ) : null}
    </div>
  );
}

/** Sezione delle Impostazioni: l'app sul telefono, la copia per usarla senza rete, le notifiche. */
export function TelefonoApp() {
  const [copia, setCopia] = useState<boolean | null>(null);
  const [supporto, setSupporto] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    // Preferenza salvata nel browser: si legge dopo il montaggio.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCopia(copiaAccesa());
    setSupporto(swSupportato());
  }, []);

  async function cambia(v: boolean) {
    // La spunta segue subito il dito; la copia si accende o si cancella subito dopo.
    setCopia(v);
    await impostaCopia(v);
    setMsg(
      v
        ? "Acceso. Da ora ogni pagina che apri del tuo spazio resta leggibile anche senza rete, su questo telefono."
        : "Spento. La copia è stata cancellata da questo telefono.",
    );
  }

  return (
    <section className="form-card scroll-mt-28" id="telefono" aria-labelledby="telefono-titolo" data-testid="impostazioni-telefono">
      <h2 id="telefono-titolo" className="form-card-title">
        Cura Privata sul telefono
      </h2>
      <p className="form-card-text">
        Dal menu del browser, «Aggiungi a schermata Home»: Cura Privata si apre come un&apos;app, a tutto schermo.
      </p>
      <h3 className="mt-5 flex items-center gap-2 text-[1.1875rem] font-extrabold text-ink">
        <HardDriveDownload aria-hidden className="h-5 w-5 text-teal" /> Tieni una copia sul telefono
      </h3>
      {supporto ? (
        <>
          <p className="form-card-text">
            Per rivedere referti, numeri e promemoria anche senza rete, per esempio in sala d&apos;attesa. La copia resta solo su questo
            telefono e si cancella quando esci dal tuo spazio. Su un telefono che usano anche altri, lasciala spenta.
          </p>
          <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-[1.0625rem] font-semibold text-ink">
            <input type="checkbox" className="h-6 w-6 accent-[var(--color-teal)]" checked={Boolean(copia)} disabled={copia === null} onChange={(e) => void cambia(e.target.checked)} data-testid="copia-telefono" />
            Tieni una copia sul telefono
          </label>
          {msg ? (
            <p className="mt-2 text-[1rem] text-ink-soft" role="status">
              {msg}
            </p>
          ) : null}
        </>
      ) : (
        <p className="form-card-text">Questo browser non permette di tenere una copia: serve una connessione per vedere i tuoi dati.</p>
      )}
      <h3 className="mt-5 flex items-center gap-2 text-[1.1875rem] font-extrabold text-ink">
        <BellRing aria-hidden className="h-5 w-5 text-teal" /> Notifiche dei promemoria
      </h3>
      <NotificheTelefono inImpostazioni />
    </section>
  );
}
