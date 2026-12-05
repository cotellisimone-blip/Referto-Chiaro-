"use client";

import { useEffect, useState } from "react";
import { Smartphone, X } from "lucide-react";
import { track } from "@/components/site/track";

/**
 * 5/12/2026 (punto 13 dei «20 punti»): proporre di mettere Cura Privata sulla schermata Home, come un'app. Un'icona sul
 * telefono fa tornare più di un indirizzo da ricordare. Android (Chrome): il pulsante apre la richiesta del telefono.
 * iPhone (Safari): spieghiamo i due tocchi, perché Safari non ha la richiesta automatica. Si nasconde se il sito è già
 * aperto come app o se la persona ha detto «No, grazie» (ricordato nel browser, nessun dato al server).
 */
const KEY = "cp-installa-no";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallaApp({ compatto = false }: { compatto?: boolean }) {
  const [evento, setEvento] = useState<BeforeInstallPromptEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [visibile, setVisibile] = useState(false);
  const [fatto, setFatto] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "1") return;
    } catch {
      // senza localStorage si propone comunque
    }
    const standalone = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) return;
    const ua = navigator.userAgent;
    const isIos = /iPhone|iPad|iPod/.test(ua) && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    // L'iPhone non manda l'evento: le istruzioni compaiono subito (stato aggiornato dopo il montaggio, voluto).
    if (isIos) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIos(true);
      setVisibile(true);
    }
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvento(e as BeforeInstallPromptEvent);
      setVisibile(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const noGrazie = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      // niente
    }
    setVisibile(false);
  };

  if (!visibile) return null;
  return (
    <div className={compatto ? "side-card" : "form-card"} data-testid="installa-app">
      <div className="flex items-start justify-between gap-3">
        <p className="side-card-title flex items-center gap-2">
          <Smartphone aria-hidden className="h-5 w-5 text-teal" /> Tienilo sul telefono
        </p>
        <button type="button" onClick={noGrazie} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-mist" aria-label="No, grazie">
          <X aria-hidden className="h-5 w-5" />
        </button>
      </div>
      {fatto ? (
        <p className="mt-2 text-base text-ink-soft" role="status">
          Fatto: trovi Cura Privata tra le tue app.
        </p>
      ) : ios ? (
        <p className="mt-2 text-base text-ink-soft">
          Su iPhone: tocca il tasto <strong>Condividi</strong> (il quadrato con la freccia in su), poi <strong>Aggiungi alla schermata Home</strong>. L&apos;icona di Cura Privata comparirà tra le tue app.
        </p>
      ) : (
        <>
          <p className="mt-2 text-base text-ink-soft">Un&apos;icona tra le tue app: la apri con un tocco e ritrovi subito i tuoi referti.</p>
          <button
            type="button"
            className="btn btn-primary mt-4 w-full"
            onClick={async () => {
              if (!evento) return;
              await evento.prompt();
              const c = await evento.userChoice;
              if (c.outcome === "accepted") {
                setFatto(true);
                track("installa-app");
              }
              setEvento(null);
            }}
          >
            Aggiungi alla schermata Home
          </button>
        </>
      )}
    </div>
  );
}
