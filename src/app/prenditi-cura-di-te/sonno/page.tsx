import type { Metadata } from "next";
import { MalattiaRoute, malattiaMetadata } from "@/components/malattie/route";
import { getMalattia } from "@/content/malattie";
import "@/components/strumenti-salute/strumenti.css";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { ORE_SONNO } from "@/content/benessere";

const SONNO = getMalattia("sonno")!;

export const metadata: Metadata = malattiaMetadata(SONNO);

/**
 * L'area Sonno di «Prenditi cura di te» (passo 5). 22/11/2026: prima stava in /malattie/sonno (il vecchio indirizzo
 * rimanda qui). È la stessa pagina «Insonnia» con le porte per problema, il percorso di due settimane e le pagine
 * tecniche in /prenditi-cura-di-te/sonno/{argomento}.
 */
export default function SonnoPage() {
  return (
    <MalattiaRoute
      m={SONNO}
      extra={
        <SezioneStrumento id="ore" kicker="Per età" titolo="Quante ore di sonno servono?" testo="Le fasce indicate dalla National Sleep Foundation. Conta anche la qualità: se ti svegli stanco anche dormendo abbastanza, parlane con il medico.">
          <table className="ss-tab">
            <caption>Ore di sonno consigliate, a notte</caption>
            <thead>
              <tr>
                <th scope="col">Età</th>
                <th scope="col">Ore</th>
              </tr>
            </thead>
            <tbody>
              {ORE_SONNO.map((r) => (
                <tr key={r.eta}>
                  <th scope="row">{r.eta}</th>
                  <td>{r.ore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </SezioneStrumento>
      }
    />
  );
}
