"use client";

import { useEffect, useState } from "react";

/**
 * Gli strumenti gratuiti del passo 5 ricordano i dati SOLO su questo dispositivo (localStorage): niente account, niente
 * invio a noi. Lo dicono anche in pagina. Se il browser non permette di salvare, funzionano lo stesso per la visita.
 */
export function useLocale<T>(chiave: string, iniziale: T): [T, (v: T) => void, boolean] {
  const [v, setV] = useState<T>(iniziale);
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    // Lettura una tantum da localStorage dopo il primo disegno (sul server non c'è).
    /* eslint-disable react-hooks/set-state-in-effect */
    try {
      const raw = localStorage.getItem(chiave);
      if (raw !== null) setV(JSON.parse(raw) as T);
    } catch {
      /* niente */
    }
    setPronto(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [chiave]);
  const scrivi = (x: T) => {
    setV(x);
    try {
      localStorage.setItem(chiave, JSON.stringify(x));
    } catch {
      /* spazio pieno o modalità privata */
    }
  };
  return [v, scrivi, pronto];
}

export function oggiIso(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Lunedì della settimana, «AAAA-MM-GG». */
export function lunediIso(d = new Date()): string {
  const x = new Date(d);
  const g = (x.getDay() + 6) % 7;
  x.setDate(x.getDate() - g);
  return oggiIso(x);
}

export function num(s: string): number {
  return Number(String(s).replace(",", ".").trim());
}

export function fmt(n: number, dec = 1): string {
  return new Intl.NumberFormat("it-IT", { maximumFractionDigits: dec }).format(n);
}
