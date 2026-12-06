"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Gli strumenti gratuiti del passo 5 ricordano i dati SOLO su questo dispositivo (localStorage): niente account, niente
 * invio a noi. Lo dicono anche in pagina. Se il browser non permette di salvare, funzionano lo stesso per la visita.
 */
export function useLocale<T>(
  chiave: string | null,
  iniziale: T,
): [T, (v: T) => void, boolean] {
  const [v, setV] = useState<T>(iniziale);
  const [pronto, setPronto] = useState(false);
  // Un tocco arrivato prima che la chiave sia pronta (es. la settimana dipende dalla data letta sul telefono) non va perso:
  // lo si salva appena la chiave c'è, se per quella chiave non c'era ancora nulla.
  const inAttesa = useRef<{ v: T } | null>(null);
  useEffect(() => {
    // Lettura una tantum da localStorage dopo il primo disegno (sul server non c'è).
    /* eslint-disable react-hooks/set-state-in-effect */
    if (chiave === null) return;
    try {
      const raw = localStorage.getItem(chiave);
      if (raw !== null) setV(JSON.parse(raw) as T);
      else if (inAttesa.current)
        localStorage.setItem(chiave, JSON.stringify(inAttesa.current.v));
      inAttesa.current = null;
    } catch {
      /* niente */
    }
    setPronto(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [chiave]);
  const scrivi = (x: T) => {
    setV(x);
    if (chiave === null) {
      inAttesa.current = { v: x };
      return;
    }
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
  return new Intl.NumberFormat("it-IT", { maximumFractionDigits: dec }).format(
    n,
  );
}

/**
 * La data di oggi letta sul telefono, dopo il primo disegno (null prima). Le pagine sono statiche: leggere l'ora mentre
 * si costruiscono la fisserebbe per sempre.
 */
export function useOggi(): Date | null {
  const [d, setD] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- l'ora si legge solo sul telefono
    setD(new Date());
  }, []);
  return d;
}
