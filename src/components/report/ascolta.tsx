"use client";
import { useEffect, useState, useSyncExternalStore } from "react";

const noop = () => () => {};
import { Square, Volume2 } from "lucide-react";

/**
 * 15/12/2026: «Ascolta» legge ad alta voce il riassunto e le frasi dei valori fuori, con la voce italiana del telefono.
 * Il testo è quello già scritto dal codice: nessun servizio esterno, niente esce dal dispositivo.
 * Se il browser non ha la sintesi vocale il pulsante non compare.
 */
export function Ascolta({ testo, etichetta = "Ascolta il riassunto" }: { testo: string; etichetta?: string }) {
  const ok = useSyncExternalStore(noop, () => "speechSynthesis" in window, () => false);
  const [parla, setParla] = useState(false);
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);
  if (!ok) return null;
  const toggle = () => {
    const s = window.speechSynthesis;
    if (parla) {
      s.cancel();
      setParla(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(testo);
    u.lang = "it-IT";
    u.rate = 0.92;
    const voce = s.getVoices().find((v) => v.lang?.toLowerCase().startsWith("it"));
    if (voce) u.voice = voce;
    u.onend = () => setParla(false);
    u.onerror = () => setParla(false);
    s.cancel();
    s.speak(u);
    setParla(true);
  };
  return (
    <button type="button" className="ascolta" aria-pressed={parla} onClick={toggle} data-testid="ascolta">
      {parla ? <Square aria-hidden className="h-4 w-4" /> : <Volume2 aria-hidden className="h-5 w-5" />}
      {parla ? "Ferma la voce" : etichetta}
    </button>
  );
}
