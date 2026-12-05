import { pageTitle } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { ALargeSmall, ArrowRight, BadgeCheck, Building2, ServerCog, UserRound, BookOpenCheck, CircleHelp, Footprints, SearchCheck, TextAlignStart, X } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Photo } from "@/components/ui/photo";
import { Section } from "@/components/ui/section";
import { ILLUSTRATIVE_PHOTOS, SHOW_ILLUSTRATIVE_PHOTOS } from "@/content/media";
import { domicilioEnabled, mediciEnabled, videoconsultoEnabled } from "@/lib/medici";
import { PageLd } from "@/components/site/page-ld";
import { readFondatore, readTitolare, regioneDati } from "@/domain/titolare";
import { revisioneContenuti } from "@/content/revisione-medica";

/** 14/11/2026: senza medici (src/lib/medici.ts) i testi dicono solo quello che c'è. */
const MEDICI = mediciEnabled();

export const metadata: Metadata = {
  title: pageTitle("Chi siamo e perché spieghiamo i referti"),
  description: MEDICI
    ? "Perché esiste Cura Privata: spiegare i referti in parole semplici e portarti da un medico quando serve. In che cosa crediamo e che cosa qui non troverai."
    : "Perché esiste Cura Privata: spiegare i referti in parole semplici e prepararti a parlarne con il tuo medico. In che cosa crediamo e che cosa qui non troverai.",
  alternates: { canonical: "/chi-siamo" },
};

const BELIEFS = [
  { icon: BookOpenCheck, title: "Capire è un tuo diritto", text: "Sapere che cosa c'è scritto nel tuo referto ti spetta. Non sostituisce il medico: ti prepara a parlargli." },
  { icon: SearchCheck, title: "La fiducia si verifica", text: "Ogni numero rimanda alla riga del referto da cui viene, e ogni spiegazione alla sua fonte." },
  { icon: CircleHelp, title: "Meglio «non lo so»", text: "Se un dato non si legge, ci fermiamo e te lo diciamo. Non tiriamo a indovinare." },
];

const CARE = [
  { icon: ALargeSmall, title: "Testo grande", text: "Caratteri grandi già in partenza, e un tasto per ingrandirli ancora." },
  { icon: TextAlignStart, title: "Poche parole", text: "Frasi brevi, e nessuna sigla lasciata senza spiegazione." },
  { icon: Footprints, title: "Un passo per volta", text: "Ogni schermata ti chiede una cosa sola e ti dice che cosa succede dopo." },
];

const NOT_HERE = ["Testimonianze inventate", "Numeri di utenti gonfiati", "Medici o collaborazioni che non esistono"];

export default function Page() {
  const photo = ILLUSTRATIVE_PHOTOS.mani;
  const fondatore = readFondatore();
  const titolare = readTitolare();
  const rev = revisioneContenuti();
  return (
    <>
      <PageLd path="/chi-siamo" meta={metadata} name="Chi siamo" />
      <PageHeader
        eyebrow="Chi siamo"
        title="Un referto non dovrebbe fare paura."
        lead={MEDICI ? "Spesso spaventa solo perché è scritto in un'altra lingua. Cura Privata nasce per tradurlo in parole semplici e, quando serve una persona, portarti da un medico." : "Spesso spaventa solo perché è scritto in un'altra lingua. Cura Privata nasce per tradurlo in parole semplici e prepararti a parlarne con il tuo medico."}
      >
        <p className="wow-quote mt-7">Un referto si capisce meglio quando qualcuno te lo spiega con calma.</p>
      </PageHeader>

      <section aria-labelledby="storia-titolo" className="section">
        <div className="container-rc story">
          {SHOW_ILLUSTRATIVE_PHOTOS ? (
            <figure className="story-photo">
              <Photo photo={photo} sizes="(min-width: 900px) 44vw, 92vw" />
              <figcaption className="caption-illus bottom-4 left-4">Immagine illustrativa</figcaption>
            </figure>
          ) : null}
          <div>
            <h2 id="storia-titolo" className="display-lg">
              Prima capisci. Poi decidi, con il tuo medico.
            </h2>
            <p className="lead mt-5">
              Con un referto in mano ci si sente soli: sigle, asterischi, numeri fuori colonna. Noi partiamo da lì. Ti diciamo che cosa misura ogni esame e dove cade il tuo valore rispetto all&apos;intervallo del laboratorio, senza giudicarlo.
            </p>
            <p className="lead mt-4">{MEDICI ? (domicilioEnabled() ? "Se vuoi andare avanti c'è un medico abilitato: a casa, in video o per un secondo parere. Le decisioni restano tue e del tuo medico." : videoconsultoEnabled() ? "Se vuoi andare avanti c'è un medico abilitato, in video o per un secondo parere. Le decisioni restano tue e del tuo medico." : "Se vuoi un'altra opinione c'è un medico abilitato che legge i tuoi documenti e ti risponde per iscritto. Le decisioni restano tue e del tuo medico.") : "Poi ne parli con il tuo medico, con le domande già pronte. Le decisioni restano tue e sue."}</p>
          </div>
        </div>
      </section>

      {/* 5/12/2026 (punto 9 dei «20 punti»): chi c'è dietro, con nomi veri. Senza dati veri, il blocco dice che cosa arriverà. */}
      <Section id="chi-ce-dietro" tone="mist" eyebrow="Chi c'è dietro" title="Persone vere, dati in Europa." size="md">
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-5 lg:grid-cols-2" data-testid="chi-ce-dietro">
          <li className="tile-card" data-testid={fondatore ? "fondatore" : "fondatore-in-arrivo"}>
            {fondatore?.foto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={fondatore.foto} alt={`Foto di ${fondatore.nome}`} width={72} height={72} className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-full object-cover" />
            ) : (
              <span aria-hidden className="tile-ico">
                <UserRound />
              </span>
            )}
            <div>
              <h3 className="tile-card-title">{fondatore ? `${fondatore.nome}, ${fondatore.ruolo.toLowerCase()}` : "Chi ha creato Cura Privata"}</h3>
              <p className="tile-card-text">{fondatore ? `«${fondatore.frase}»` : "Qui troverai il nome, la foto e la storia di chi ha creato Cura Privata, prima dell'apertura."}</p>
            </div>
          </li>
          <li className="tile-card">
            <span aria-hidden className="tile-ico">
              <Building2 />
            </span>
            <div>
              <h3 className="tile-card-title">L&apos;azienda</h3>
              <p className="tile-card-text" data-testid={titolare ? "titolare" : "titolare-in-arrivo"}>
                {titolare ? `${titolare.name}, partita IVA ${titolare.vat}${titolare.address ? `, ${titolare.address}` : ""}.` : "Ragione sociale, partita IVA e sede compariranno qui e in fondo a ogni pagina prima dell'apertura."}
              </p>
            </div>
          </li>
          <li className="tile-card">
            <span aria-hidden className="tile-ico">
              <ServerCog />
            </span>
            <div>
              <h3 className="tile-card-title">Dove stanno i tuoi dati</h3>
              <p className="tile-card-text">
                {`I tuoi referti restano ${regioneDati()}, cifrati. Non li vendiamo e non li usiamo per la pubblicità. Puoi scaricarli o cancellarli tutti dalle Impostazioni, con un tocco.`}
              </p>
            </div>
          </li>
          <li className="tile-card">
            <span aria-hidden className="tile-ico">
              <BadgeCheck />
            </span>
            <div>
              <h3 className="tile-card-title">Chi rilegge le pagine sulla salute</h3>
              <p className="tile-card-text">
                {rev ? `${rev.revisore.nome}, ${rev.revisore.qualifica.toLowerCase()} (${rev.revisore.ordine}).` : "Un medico iscritto all'Ordine, con nome e cognome, prima dell'apertura."}{" "}
                <Link href="/come-scriviamo" className="link">
                  Come scriviamo
                </Link>
              </p>
            </div>
          </li>
        </ul>
      </Section>

      <Section id="valori" title="In che cosa crediamo.">
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-5 lg:grid-cols-3">
          {BELIEFS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="tile-card">
              <span aria-hidden className="tile-ico">
                <Icon />
              </span>
              <div>
                <h3 className="tile-card-title">{title}</h3>
                <p className="tile-card-text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="per-chi" tone="mist" eyebrow="Per chi è pensato" title="Per chi ha più di sessant'anni, e per chi aiuta un genitore.">
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-5 lg:grid-cols-3">
          {CARE.map(({ icon: Icon, title, text }) => (
            <li key={title} className="tile-card">
              <span aria-hidden className="tile-ico">
                <Icon />
              </span>
              <div>
                <h3 className="tile-card-title">{title}</h3>
                <p className="tile-card-text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="non-troverai" eyebrow="Per chiarezza" title="Che cosa qui non troverai." size="md">
        <ul className="excl-grid">
          {NOT_HERE.map((x) => (
            <li key={x}>
              <span aria-hidden className="cross-dot">
                <X />
              </span>
              {x}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-lg text-ink-soft">Quando ci saranno persone e numeri da mostrare, li potrai verificare.</p>
      </Section>

      <section aria-labelledby="punto-titolo" className="section">
        <div className="container-rc">
          <div className="cta-card">
            <div>
              <h2 id="punto-titolo" className="display-md">
                A che punto siamo.
              </h2>
              <p className="lead mt-3 max-w-[40rem]">
                Cura Privata è un progetto italiano in fase di sviluppo. Oggi è una versione dimostrativa: {MEDICI ? "provi tutti i servizi su documenti inventati, e le prenotazioni con un medico sono di prova" : "provi tutto su documenti inventati"}. Ogni servizio apre davvero solo dopo le verifiche che un
                servizio sanitario richiede.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/referti/esempio" className="btn btn-primary btn-lg">
                Prova con un referto di esempio <ArrowRight aria-hidden className="btn-arrow h-5 w-5" />
              </Link>
              <Link href="/stato-del-progetto" className="btn btn-secondary btn-lg">
                Guarda lo stato del progetto
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
