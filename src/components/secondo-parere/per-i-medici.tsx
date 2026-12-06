import Link from "next/link";
import { BadgeCheck, CalendarClock, Camera, FileStack, KeyRound, PenLine, Route, Scale, ShieldCheck, Wallet } from "lucide-react";
import { formatEuro } from "@/domain/offerta";
import { CHIARIMENTO_GIORNI, ONORARIO_SUGGERITO_CENTS, onorarioRange, quotaCents } from "@/domain/secondo-parere/prezzi";
import { elencoSpecialita } from "@/domain/secondo-parere/specialita";
import { CandidaturaForm } from "./candidatura";
import { LetteraParere, PARERE_BASE } from "./parts";
import { SpHero } from "./pagine";
import "./sp.css";

/**
 * «Per i medici» (6/12/2026): la porta d'ingresso degli specialisti. Che cosa decidono loro, come arrivano i casi,
 * come si scrive il parere, come vengono pagati, come li verifichiamo, e la candidatura.
 */
export function PerIMediciView() {
  const r = onorarioRange();
  const q = quotaCents();
  const decidi = [
    { I: Wallet, t: "Il tuo onorario", p: `Fra ${formatEuro(r.min)} e ${formatEuro(r.max)}, lo scegli tu e lo fatturi tu. La persona lo vede scritto a parte, accanto alla quota di servizio.` },
    { I: CalendarClock, t: "I tuoi tempi", p: "Da 1 a 5 giorni lavorativi, per ogni caso. Il tempo parte solo quando la persona ha pagato." },
    { I: Route, t: "Quanti casi", p: "Un tetto settimanale e un tasto pausa per ferie e periodi pieni. Nessun minimo." },
    { I: Camera, t: "Il tuo profilo", p: "Curriculum, temi di cui ti occupi e la tua foto, se vuoi: li scrivi e li carichi tu. Noi non scegliamo immagini al posto tuo." },
  ];
  const lavoro = [
    { I: FileStack, t: "Casi già in ordine", p: "Racconto guidato (che cosa le hanno detto, che cosa le hanno proposto, farmaci) e fino a tre domande precise. I documenti, uno per uno." },
    { I: Scale, t: "Accetti solo se ha senso", p: "Se manca un documento lo chiedi prima di accettare. Se il caso non è adatto a un parere scritto, lo rifiuti: la persona non paga nulla." },
    { I: PenLine, t: "Un parere in cinque parti", p: `La domanda, i documenti letti, che cosa ne pensi, che cosa chiedere al medico curante, i limiti. Poi firmi: il testo non si modifica più. Una domanda di chiarimento entro ${CHIARIMENTO_GIORNI} giorni.` },
    { I: KeyRound, t: "Accesso protetto", p: "Portale con verifica in due passaggi, sessioni brevi, ogni apertura dei documenti registrata. I documenti si chiudono a caso concluso." },
  ];
  return (
    <div className="tm ds sp-page">
      <SpHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: PARERE_BASE, label: "Un secondo parere" },
        ]}
        kicker="Per gli specialisti"
        title={
          <>
            Secondi pareri scritti, <em>alle tue condizioni.</em>
          </>
        }
        lead={`Cura Privata porta a specialisti verificati richieste di secondo parere già ordinate: racconto, domande precise e documenti. Rispondi per iscritto, quando vuoi, entro i giorni che scegli tu. Si parte con ${elencoSpecialita()}.`}
      >
        <div className="sp-buy">
          <a href="#candidatura" className="tm-btn tm-btn-mint" data-track="medici-candidatura">
            Candidati in cinque minuti
          </a>
        </div>
      </SpHero>

      <section className="sp-sec" aria-labelledby="pm-decidi">
        <div className="tm-wrap">
          <div className="sp-sec-h">
            <div>
              <p className="tm-kicker">Che cosa decidi tu</p>
              <h2 id="pm-decidi">
                Prezzo, tempi, carico: <em>tuoi.</em>
              </h2>
            </div>
            <p>Iscriversi non costa nulla e non ci sono esclusive. Puoi mettere in pausa il profilo quando vuoi.</p>
          </div>
          <ul className="sp-trust">
            {decidi.map(({ I, t, p }) => (
              <li key={t}>
                <I aria-hidden className="tm-ic" />
                <b>{t}</b>
                <p>{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sp-sec sp-sec-alt" aria-labelledby="pm-lavoro">
        <div className="tm-wrap">
          <div className="sp-sec-h">
            <div>
              <p className="tm-kicker">Come lavori</p>
              <h2 id="pm-lavoro">
                Meno telefonate, <em>più chiarezza.</em>
              </h2>
            </div>
            <p>Un medico del nostro gruppo smista le richieste di chi non sa a quale specialista rivolgersi: ti arrivano solo casi della tua specialità.</p>
          </div>
          <ul className="sp-trust">
            {lavoro.map(({ I, t, p }) => (
              <li key={t}>
                <I aria-hidden className="tm-ic" />
                <b>{t}</b>
                <p>{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sp-sec" aria-labelledby="pm-parere">
        <div className="tm-wrap">
          <div className="sp-sec-h">
            <div>
              <p className="tm-kicker">Il parere</p>
              <h2 id="pm-parere">
                La stessa forma, <em>per tutti.</em>
              </h2>
            </div>
            <p>Il portale ti guida parte per parte, con una bozza salvata mentre scrivi. Ecco come lo legge la persona.</p>
          </div>
          <LetteraParere />
        </div>
      </section>

      <section className="sp-sec sp-sec-alt" aria-labelledby="pm-soldi">
        <div className="tm-wrap sp-two">
          <div>
            <p className="tm-kicker">Come vieni pagato</p>
            <h2 id="pm-soldi">
              Il tuo onorario, <em>intero.</em>
            </h2>
            <p className="tm-lead mt-4">{`Con un onorario di ${formatEuro(ONORARIO_SUGGERITO_CENTS)} la persona paga ${formatEuro(ONORARIO_SUGGERITO_CENTS + q)}: ${formatEuro(ONORARIO_SUGGERITO_CENTS)} sono tuoi, ${formatEuro(q)} sono la quota di servizio di Cura Privata, uguale per tutti e scritta a parte. Non tratteniamo percentuali sul tuo onorario.`}</p>
            <p className="tm-note mt-4">Le modalità di incasso e fatturazione sono nel contratto, rivisto da avvocato e commercialista prima del lancio.</p>
          </div>
          <div>
            <p className="tm-kicker">Come ti verifichiamo</p>
            <h2>
              Tre controlli, <em>prima di pubblicarti.</em>
            </h2>
            <ul className="sp-docs-list mt-6">
              <li>
                <BadgeCheck aria-hidden className="tm-ic" /> Iscrizione all’Albo e specializzazione, sul registro nazionale FNOMCeO.
              </li>
              <li>
                <ShieldCheck aria-hidden className="tm-ic" /> Assicurazione di responsabilità professionale in corso.
              </li>
              <li>
                <PenLine aria-hidden className="tm-ic" /> Contratto firmato, con le regole del parere scritto.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="candidatura" className="sp-sec" aria-labelledby="pm-cand">
        <div className="tm-wrap sp-cand-wrap">
          <div>
            <p className="tm-kicker">Candidatura</p>
            <h2 id="pm-cand">
              Cinque minuti, <em>poi ti scriviamo noi.</em>
            </h2>
            <p className="tm-lead mt-4">Solo dati professionali. Il profilo resta invisibile finché non abbiamo completato i controlli. Lo completi poi dal tuo portale, con curriculum e foto.</p>
            <p className="tm-fine mt-4">
              Hai domande prima? <Link href="/contatti" className="link">Scrivici</Link>.
            </p>
          </div>
          <CandidaturaForm feeMin={r.min} feeMax={r.max} feeDefault={ONORARIO_SUGGERITO_CENTS} quota={q} />
        </div>
      </section>
    </div>
  );
}
