import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, BookOpenCheck, CalendarClock, FileSearch, Link2, PenLine } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PageLd } from "@/components/site/page-ld";
import { pageTitle } from "@/lib/seo";
import { dataItaliana, revisioneContenuti } from "@/content/revisione-medica";

/**
 * 5/12/2026 (punto 2 dei «20 punti»): come nascono le pagine sulla salute e chi le rilegge. Sui temi di salute
 * Google e le persone vogliono sapere chi c'è dietro un testo: questa pagina lo dice, senza inventare nessuno.
 */
export const metadata: Metadata = {
  title: pageTitle("Come scriviamo le pagine sulla salute"),
  description: "Da dove vengono le nostre spiegazioni, quali fonti usiamo, chi le rilegge e ogni quanto. Che cosa le nostre pagine non fanno: diagnosi, terapie, consigli su misura.",
  alternates: { canonical: "/come-scriviamo" },
};

const PASSI = [
  { icon: FileSearch, title: "Partiamo dalle fonti", text: "Istituto Superiore di Sanità, Ministero della Salute, servizio sanitario inglese (NHS), MedlinePlus, società scientifiche. Ogni pagina le elenca in fondo." },
  { icon: PenLine, title: "Scriviamo semplice", text: "Frasi brevi, una sigla alla volta, nessuna parola da addetti ai lavori senza spiegazione. Pensiamo a chi ha più di sessant'anni." },
  { icon: BadgeCheck, title: "Un medico rilegge", text: "Un medico iscritto all'Ordine rilegge ogni pagina prima che vada su Google. Nella pagina trovi il suo nome e il giorno." },
  { icon: CalendarClock, title: "Rileggiamo ogni anno", text: "Ogni revisione vale un anno. Se cambiamo una pagina dopo la revisione, torna bozza finché il medico non la rilegge." },
];

const MAI = [
  "Dirti che cosa significa il tuo valore: lo dice il tuo medico, che conosce la tua storia.",
  "Proporti farmaci, dosi o cure, o dirti di cambiare quelle che hai.",
  "Mettere un prodotto accanto ai valori del tuo referto.",
  "Usare parole che spaventano o che promettono: «sicuramente», «guarisce», «garantito».",
];

export default function Page() {
  const rev = revisioneContenuti();
  return (
    <>
      <PageLd path="/come-scriviamo" meta={metadata} name="Come scriviamo" />
      <PageHeader eyebrow="Come scriviamo" title="Chi scrive le nostre pagine, e chi le rilegge." lead="Una pagina sulla salute va presa sul serio solo se sai da dove viene. Qui trovi le nostre regole, le fonti e il medico che rilegge.">
        {null}
      </PageHeader>

      <Section id="revisore" title={rev ? "Il medico che rilegge." : "Il medico che rilegge: in arrivo."} size="md">
        {rev ? (
          <div className="tile-card" data-testid="revisore-medico">
            <span aria-hidden className="tile-ico">
              <BadgeCheck />
            </span>
            <div>
              <h3 className="tile-card-title">{rev.revisore.nome}</h3>
              <p className="tile-card-text">
                {rev.revisore.qualifica}, {rev.revisore.ordine}. Ha riletto guide, glossario e pagine sui valori il {dataItaliana(rev.data)}; la prossima revisione è prevista entro il {dataItaliana(rev.prossima)}.
              </p>
            </div>
          </div>
        ) : (
          <p className="lead max-w-[42rem]" data-testid="revisore-in-arrivo">
            Le pagine di oggi sono bozze: lo dice un avviso in cima a ognuna. Prima di andare su Google le rilegge un medico iscritto all&apos;Ordine, e qui comparirà il suo nome. Non scriviamo il nome di nessuno finché non ha davvero riletto.
          </p>
        )}
      </Section>

      <Section id="regole" tone="mist" title="Come nasce una pagina." size="md">
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-5 lg:grid-cols-2">
          {PASSI.map(({ icon: Icon, title, text }) => (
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

      <Section id="mai" title="Che cosa le nostre pagine non fanno mai." size="md">
        <ul className="dot-list max-w-[44rem] text-lg">
          {MAI.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="mt-6 flex items-start gap-2 text-lg text-ink-soft">
          <BookOpenCheck aria-hidden className="mt-1 h-5 w-5 shrink-0 text-teal" /> Hai trovato un errore? Scrivici dalla pagina{" "}
          <Link href="/contatti" className="link">
            Contatti
          </Link>
          : correggiamo e lo diciamo nella pagina.
        </p>
        <p className="mt-3 flex items-start gap-2 text-lg text-ink-soft">
          <Link2 aria-hidden className="mt-1 h-5 w-5 shrink-0 text-teal" />
          <span>
            Da qui: <Link href="/guide" className="link">le guide agli esami</Link>, <Link href="/valori" className="link">i valori alti o bassi</Link>, <Link href="/glossario" className="link">il glossario</Link>.
          </span>
        </p>
      </Section>
    </>
  );
}
