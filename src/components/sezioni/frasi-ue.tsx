import { BadgeCheck, Ban } from "lucide-react";
import { soloNotaUE, type CategoriaMarket } from "@/content/market";

/**
 * «Che cosa si può dire, e che cosa no» (5/12/2026, «60 miglioramenti», sezione 1, punto 8). Le frasi autorizzate
 * dall'Unione europea per la sostanza, citate per intero (src/content/market.ts), e le promesse che invece nessuno
 * può scrivere. Serve a riconoscere la pubblicità esagerata, non a scegliere un prodotto.
 */
const VIETATE = ["«Cura», «guarisce» o «previene» una malattia", "«Depura», «disintossica» o «brucia i grassi»", "«Approvato dal Ministero»: la notifica non è un'approvazione"];

export function FrasiUE({ categorie }: { categorie: CategoriaMarket[] }) {
  if (!categorie.length) return null;
  return (
    <section aria-labelledby="i-ue" data-testid="frasi-ue">
      <h2 id="i-ue">
        <BadgeCheck aria-hidden className="tm-ic" /> Che cosa si può dire, e che cosa no
      </h2>
      {categorie.map((c) => (
        <div key={c.id} className="ds-ue">
          {categorie.length > 1 ? <p className="ds-ue-k">{c.nome}</p> : null}
          {c.frasiUE.length === 0 ? (
            <p>Per questa sostanza l&apos;Unione europea non ha autorizzato frasi sulla salute: chi ne promette un effetto lo fa senza permesso.</p>
          ) : soloNotaUE(c) ? (
            <p>{c.frasiUE[0]}</p>
          ) : (
            <>
              <p>Le frasi autorizzate dall&apos;Unione europea, valide solo se il prodotto ne contiene abbastanza:</p>
              <ul className="ds-dots">
                {c.frasiUE.map((f) => (
                  <li key={f}>«{f}»</li>
                ))}
              </ul>
            </>
          )}
        </div>
      ))}
      <p className="ds-ue-no">
        <Ban aria-hidden className="tm-ic" /> Su un integratore nessuno può scrivere:
      </p>
      <ul className="ds-dots ds-dots-warn">
        {VIETATE.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
    </section>
  );
}
