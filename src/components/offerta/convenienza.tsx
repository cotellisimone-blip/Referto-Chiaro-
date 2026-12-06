import { videoconsultoEnabled } from "@/lib/medici";
import Link from "next/link";
import { ArrowRight, Gift, Languages, MessagesSquare, Package, Scale, ShieldCheck, Timer, Users } from "lucide-react";
import { CONFRONTO, DOMANDE_REFERTO, GARANZIA_MEDICO, GARANZIA_PRIMO_REFERTO, PARERE_TEMPI, confrontoEnabled, domandeRefertoCents, pacchettoDisplay, pacchettoEnabled, rimborsoEnabled } from "@/domain/convenienza";
import { famigliaPrice, PIANO_FAMIGLIA_STATO } from "@/domain/famiglia/piano";
import { formatEuro, isVetrina } from "@/domain/offerta";
// Vetrina (SITE_PROFILE=vetrina): niente acquisti, le pagine pubbliche non portano all'area personale.
import { secondoParereEnabled } from "@/lib/medici";
import { RipiegabileTelefono } from "./ripiegabile-telefono";

/**
 * 2/12/2026 («Battere i concorrenti con prezzo e servizi», sì di Simone a tutte le proposte): nella pagina Prezzi,
 * sotto i servizi, come pagare meno (P1 pacchetto, P2 piano Famiglia, P7 codice partner, S2 15 minuti sul referto),
 * le garanzie (P3, P4, P5) e una riga di confronto con il mercato senza nomi (P6).
 */
export function ConvenienzaPrezzi({ medici }: { medici: boolean }) {
  const pack = pacchettoEnabled() ? pacchettoDisplay() : null;
  const fam = PIANO_FAMIGLIA_STATO === "attivo" ? famigliaPrice() : null;
  const modi = [
    pack && { id: "pacchetto", icon: Package, title: `Pacchetto da 3 referti · ${pack.amount}`, text: pack.note, ...(isVetrina() ? { href: "/lettura-referti#avvisami", cta: "Avvisami quando parte" } : { href: "/area-personale/acquisti", cta: "Compra il pacchetto" }) },
    fam && { id: "famiglia", icon: Users, title: `Piano Famiglia · ${fam.amount} l'anno`, text: `Per te e fino a cinque familiari: referti spiegati inclusi, diari, promemoria${medici && videoconsultoEnabled() ? `, ${fam.discount} in meno su ogni videoconsulto` : ""}. Oppure ${fam.monthPass} per un mese.`, href: "/famiglia#piano", cta: "Scopri il piano" },
    medici && videoconsultoEnabled() && { id: "domande", icon: MessagesSquare, title: `${DOMANDE_REFERTO.name} · ${formatEuro(domandeRefertoCents())}`, text: DOMANDE_REFERTO.oneLiner, href: "/richiedi/videoconsulto?formato=breve", cta: "Prenota 15 minuti" },
    { id: "codice", icon: Gift, title: "Primo referto gratis con un codice", text: "Il tuo medico, la tua farmacia o la tua azienda ti hanno dato una cartolina con un codice? Scrivilo al momento di pagare.", href: "/farmacie-amiche", cta: "Come funziona" },
  ].filter(Boolean) as { id: string; icon: typeof Gift; title: string; text: string; href: string; cta: string }[];

  const garanzie = [
    rimborsoEnabled() && { id: "rimborso", icon: ShieldCheck, text: GARANZIA_PRIMO_REFERTO },
    medici && videoconsultoEnabled() && { id: "medico", icon: Timer, text: GARANZIA_MEDICO },
    medici && secondoParereEnabled() && { id: "parere", icon: Timer, text: PARERE_TEMPI },
  ].filter(Boolean) as { id: string; icon: typeof Gift; text: string }[];

  const confronto = confrontoEnabled()
    ? [
        { id: "referto", ...CONFRONTO.referto, noi: CONFRONTO.referto.noi() },
        ...(medici && videoconsultoEnabled() ? [{ id: "video", ...CONFRONTO.video, noi: CONFRONTO.video.noi() }] : []),
        ...(medici && secondoParereEnabled() ? [{ id: "parere", ...CONFRONTO.parere, noi: CONFRONTO.parere.noi() }] : []),
      ]
    : [];


  return (
    <div className="mt-6 sm:mt-14" data-testid="convenienza">
      <section aria-labelledby="paga-meno">
        <RipiegabileTelefono titolo="Per pagare ancora meno." titoloId="paga-meno">
        <div className="grid gap-10 sm:gap-14">
        <div>
        <ul className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-5">
          {modi.map(({ id, icon: Icon, title, text, href, cta }) => (
            <li key={id} className="tile-card" data-modo={id}>
              <span aria-hidden className="tile-ico">
                <Icon />
              </span>
              <div className="min-w-0">
                <h3 className="tile-card-title">{title}</h3>
                <p className="tile-card-text">{text}</p>
                <Link href={href} className="link mt-2 inline-flex min-h-11 items-center font-semibold">
                  {cta} <ArrowRight aria-hidden className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[1.0625rem] text-ink-soft">
          <Languages aria-hidden className="mr-1.5 inline h-5 w-5 align-[-0.2em] text-teal" />
          Il referto spiegato nella tua lingua: inglese, rumeno, arabo, spagnolo, ucraino, cinese.{" "}
          <Link href="/referto-nella-tua-lingua" className="link font-semibold">
            Avvisami per la mia lingua
          </Link>
        </p>
        </div>

      {garanzie.length ? (
        <section aria-labelledby="garanzie" data-testid="garanzie">
          <h2 id="garanzie" className="display-lg max-w-3xl">
            Le nostre garanzie.
          </h2>
          <ul className="mt-5 grid gap-3 sm:mt-6 sm:gap-4">
            {garanzie.map(({ id, icon: Icon, text }) => (
              <li key={id} data-garanzia={id} className="flex items-start gap-3 rounded-2xl bg-mist px-5 py-4 text-[1.125rem] leading-snug text-ink">
                <Icon aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-teal" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {confronto.length ? (
        <section aria-labelledby="confronto" data-testid="confronto-mercato">
          <h2 id="confronto" className="display-lg max-w-3xl">
            Quanto si paga di solito.
          </h2>
          <ul className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-5">
            {confronto.map((c) => (
              <li key={c.id} className="tile-card" data-confronto={c.id}>
                <span aria-hidden className="tile-ico">
                  <Scale />
                </span>
                <div className="min-w-0">
                  <p className="tile-card-text">{c.mercato}</p>
                  <p className="tile-card-title mt-2">{c.noi}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-base text-muted">Prezzi di mercato letti su siti pubblici italiani a dicembre 2026; possono cambiare.</p>
        </section>
      ) : null}
        </div>
        </RipiegabileTelefono>
      </section>
    </div>
  );
}
