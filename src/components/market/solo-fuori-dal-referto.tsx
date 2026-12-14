"use client";

import { Suspense, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";

/**
 * 3/12/2026 (Simone: «senza aggiungerlo dopo i referti»): i prodotti in fondo a una scheda integratore si vedono solo
 * se la scheda NON è stata aperta dal report. Dal report i collegamenti portano «?da=referto»: allora al posto dei
 * prodotti resta una riga verso il Market. Senza JavaScript non si vede niente (prima la sicurezza, poi la vendita).
 */
function Gate({ children, altrimenti }: { children: ReactNode; altrimenti: ReactNode }) {
  const sp = useSearchParams();
  return <>{sp.get("da") === "referto" ? altrimenti : children}</>;
}

export function SoloFuoriDalReferto({ children, altrimenti }: { children: ReactNode; altrimenti: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Gate altrimenti={altrimenti}>{children}</Gate>
    </Suspense>
  );
}
