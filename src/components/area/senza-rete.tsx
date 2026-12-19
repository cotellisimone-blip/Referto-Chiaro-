"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { WifiOff } from "lucide-react";

/**
 * 19/12/2026 (punto 6): una riga in cima all'area quando manca la rete. Dice se quello che si vede è la copia salvata
 * sul telefono (e di quando) oppure come averla.
 */
export function SenzaRete() {
  const [offline, setOffline] = useState(false);
  const [copia, setCopia] = useState<string | null>(null);
  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    const c = (e: Event) => {
      setCopia((e as CustomEvent<string>).detail);
      setOffline(true);
    };
    // Stato iniziale letto dopo il montaggio (il server non sa se il telefono è in rete).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOffline(!navigator.onLine);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    window.addEventListener("cp-copia", c);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
      window.removeEventListener("cp-copia", c);
    };
  }, []);
  if (!offline) return null;
  const quando = copia && copia !== "1" && !Number.isNaN(Date.parse(copia)) ? new Date(copia).toLocaleString("it-IT", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) : null;
  return (
    <p className="callout callout-warn col-span-full" role="status" data-testid="senza-rete">
      <span aria-hidden className="callout-ico">
        <WifiOff />
      </span>
      <span>
        <span className="callout-title">Sei senza rete.</span>{" "}
        {copia ? (
          <>Stai vedendo la copia salvata sul telefono{quando ? ` (${quando})` : ""}. Per aggiungere o cambiare qualcosa serve la connessione.</>
        ) : (
          <>
            Per vedere i tuoi referti anche senza rete, accendi «Tieni una copia sul telefono» nelle{" "}
            <Link href="/area-personale/impostazioni#telefono" className="link">
              Impostazioni
            </Link>
            .
          </>
        )}
      </span>
    </p>
  );
}
