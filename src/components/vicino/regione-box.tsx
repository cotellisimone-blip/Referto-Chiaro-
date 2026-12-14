import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FSE_NAZIONALE, type Regione } from "@/content/regioni";

/** I collegamenti utili di una Regione: CUP online, Fascicolo, 116117, esenzioni. Server o client, nessuno stato. */
export function RegioneBox({ r, pagina = true }: { r: Regione; pagina?: boolean }) {
  return (
    <div className="vt-reg" data-testid={`regione-${r.slug}`}>
      <ul className="vt-reg-l">
        <li>
          <b>Prenotare online (CUP)</b>
          {r.cup ? (
            <>
              <a href={r.cup.url} target="_blank" rel="noopener noreferrer">
                Il CUP online {r.in} <ExternalLink aria-hidden />
              </a>
              {r.cup.nota ? <small>{r.cup.nota}</small> : null}
            </>
          ) : (
            <small>Per {r.nome} non abbiamo un indirizzo web verificato: si prenota per telefono, allo sportello, in farmacia o dall’app della Regione.</small>
          )}
        </li>
        <li>
          <b>Fascicolo sanitario</b>
          <a href={r.fse ?? FSE_NAZIONALE} target="_blank" rel="noopener noreferrer">
            {r.fse ? `Il Fascicolo ${r.in}` : "Dal portale nazionale, scegli la tua Regione"} <ExternalLink aria-hidden />
          </a>
        </li>
        <li>
          <b>Guardia medica, 116117</b>
          {r.n116117 ? (
            <>
              <span>Attivo in tutta la Regione, gratuito.</span>
              {r.n116117.url ? (
                <a href={r.n116117.url} target="_blank" rel="noopener noreferrer">
                  La pagina della Regione <ExternalLink aria-hidden />
                </a>
              ) : null}
            </>
          ) : (
            <small>Il 116117 si sta attivando Regione per Regione: se non risponde, il numero della guardia medica è sul sito della tua {r.asl}.</small>
          )}
        </li>
        {r.esenzioni ? (
          <li>
            <b>Esenzioni</b>
            <a href={r.esenzioni} target="_blank" rel="noopener noreferrer">
              Le esenzioni {r.in} <ExternalLink aria-hidden />
            </a>
          </li>
        ) : null}
      </ul>
      {pagina ? (
        <Link href={`/vicino-a-te/${r.slug}`} className="vt-go">
          Tutto su {r.nome} <ArrowRight aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}
