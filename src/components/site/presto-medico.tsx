import Link from "next/link";
import { ArrowRight, Stethoscope } from "lucide-react";
import { CON_UN_MEDICO_HREF } from "@/lib/medici";

/**
 * «Presto anche con un medico» (13/11/2026): l'unico posto in cui, con i medici spenti, il pubblico vede i servizi con un
 * medico. Nessun prezzo, niente da comprare: solo che cosa arriverà e la lista d'attesa (sulla pagina /con-un-medico).
 */
// 3/12/2026 (Simone): al lancio solo il secondo parere scritto; visita e videoconsulto non si annunciano più.
export const PRESTO_SERVIZI = [
  { icon: Stethoscope, t: "Secondo parere", d: "Un medico esamina i tuoi documenti e ti risponde per iscritto. Ti avvisiamo per email." },
] as const;

export function PrestoMedico({ className = "", headingLevel = 2 }: { className?: string; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <aside aria-labelledby="presto-medico-t" className={`presto-medico ${className}`}>
      <div className="min-w-0">
        <p className="presto-medico-kicker">
          <span aria-hidden className="presto-medico-dot" />
          In arrivo
        </p>
        <H id="presto-medico-t" className="presto-medico-title">
          Presto anche con un medico.
        </H>
        <p className="presto-medico-lead">
          Il secondo parere scritto di un medico: arriva quando avremo scelto i medici con cui lavorare.
        </p>
      </div>
      <Link href={CON_UN_MEDICO_HREF} className="btn btn-secondary shrink-0" data-track="cta-presto-medico">
        Avvisami quando parte <ArrowRight aria-hidden className="btn-arrow h-5 w-5" />
      </Link>
    </aside>
  );
}
