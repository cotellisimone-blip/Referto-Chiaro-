"use client";

import { useEffect } from "react";
import { track } from "@/components/site/track";

/**
 * 5/12/2026 (punto 20 dei «20 punti»): conta, per ciascun titolo della prova A/B, le visite alla home, i clic su
 * «Inizia da te» e i clic verso il referto spiegato. Solo totali del giorno, nessun identificativo.
 */
export function AbHome() {
  useEffect(() => {
    const v = document.documentElement.getAttribute("data-ab");
    if (v !== "a" && v !== "b") return;
    track(`ab-home-${v}-visita`);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href") ?? "";
      if (a?.classList.contains("hb-start")) track(`ab-home-${v}-inizia`);
      else if (/^\/(lettura-referti|referti\/esempio|area-personale\/nuovo|accedi)/.test(href)) track(`ab-home-${v}-referto`);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
