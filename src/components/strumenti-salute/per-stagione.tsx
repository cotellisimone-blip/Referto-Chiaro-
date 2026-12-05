"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Sceglie sul telefono la versione di stagione (5/12/2026). Le pagine sono statiche: il mese non si legge mentre si
 * costruiscono, quindi si preparano tutte le versioni e si mostra quella del mese corrente. Prima del primo disegno
 * vale la prima della lista.
 */
export function PerStagione({ voci }: { voci: { mesi: number[]; node: ReactNode }[] }) {
  const [m, setM] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- il mese si legge solo sul telefono
    setM(new Date().getMonth() + 1);
  }, []);
  const v = (m !== null ? voci.find((x) => x.mesi.includes(m)) : null) ?? voci[0];
  return <>{v?.node ?? null}</>;
}
