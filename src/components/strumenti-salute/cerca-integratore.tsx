"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Search, TriangleAlert } from "lucide-react";

/**
 * «Lo sto già prendendo» (5/12/2026, «60 miglioramenti» 1.4). Scrivi l'ingrediente e vedi subito: che cos'è, se l'UE ha
 * autorizzato frasi sulla salute (un dato oggettivo al posto di un nostro «voto»), l'avvertenza che conta e la scheda.
 * Niente dosi: quelle le decide il medico (regola delle schede, src/content/integratori.ts).
 */
export interface VoceIntegratore {
  slug: string;
  nome: string;
  alias: string;
  riga: string;
  frasiUE: number;
  attenzione: string;
}

function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export function CercaIntegratore({ voci }: { voci: VoceIntegratore[] }) {
  const [q, setQ] = useState("");
  const out = useMemo(() => {
    const t = norm(q).trim();
    if (t.length < 2) return null;
    return voci.filter((v) => norm(`${v.nome} ${v.alias}`).includes(t)).slice(0, 5);
  }, [q, voci]);
  return (
    <div className="ss-box" data-testid="cerca-integratore">
      <label className="ss-k" htmlFor="ss-int-q">
        <Search aria-hidden /> Che cosa stai prendendo?
      </label>
      <input id="ss-int-q" type="search" className="ss-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Per esempio: magnesio, melatonina, D3, fermenti" autoComplete="off" />
      <div aria-live="polite">
        {out && out.length === 0 ? <p className="ss-nota">Non abbiamo ancora una scheda con questo nome. Prova con la sostanza principale scritta sull&apos;etichetta.</p> : null}
        {out?.length ? (
          <ul className="ss-int">
            {out.map((v) => (
              <li key={v.slug}>
                <p className="ss-int-t">
                  <b>{v.nome}</b> {v.riga}
                </p>
                <p className={v.frasiUE ? "ss-ue-si" : "ss-ue-no"}>
                  <BadgeCheck aria-hidden />
                  {v.frasiUE ? "L'Unione europea ha autorizzato frasi sulla salute per questa sostanza." : "Nessuna frase sulla salute autorizzata dall'Unione europea: diffida delle promesse."}
                </p>
                <p className="ss-att">
                  <TriangleAlert aria-hidden /> {v.attenzione}
                </p>
                <Link href={`/integratori/${v.slug}`} className="ss-go">
                  Leggi la scheda <ArrowRight aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
