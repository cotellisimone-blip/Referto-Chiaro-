import type { Metadata } from "next";
import { Acquisti } from "@/components/area/acquisti";
import { annoPersonaDisplay, annoPersonaEnabled, pacchettoDisplay, pacchettoEnabled, regaloEnabled } from "@/domain/convenienza";
import { famigliaIncludes, famigliaPrice, PIANO_FAMIGLIA_STATO } from "@/domain/famiglia/piano";

export const metadata: Metadata = { title: "Acquisti, regali e inviti" };

/** 2/12/2026 (P1, P2): il pacchetto da 3 referti e il piano Famiglia, comprati dall'area personale. */
export default function AcquistiPage() {
  const f = famigliaPrice();
  return (
    <Acquisti
      pacchetto={pacchettoEnabled() ? pacchettoDisplay() : null}
      anno={annoPersonaEnabled() ? annoPersonaDisplay() : null}
      regalo={regaloEnabled() ? { amount: pacchettoDisplay().amount } : null}
      famiglia={PIANO_FAMIGLIA_STATO === "attivo" ? { anno: f.amount, mese: f.monthPass, includes: famigliaIncludes(), mensile: f.monthly } : null}
    />
  );
}
