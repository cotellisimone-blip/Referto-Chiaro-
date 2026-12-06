import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bone,
  CircleAlert,
  Clock,
  FlaskRound,
  GraduationCap,
  HeartPulse,
  Lock,
  MapPin,
  Plus,
  Ribbon,
  ShieldCheck,
  Soup,
  Stethoscope,
  Undo2,
  UserRoundCheck,
} from "lucide-react";
import { formatEuro } from "@/domain/offerta";
import { ESEMPIO_LABEL, PARERE_ESEMPIO } from "@/domain/secondo-parere/esempi";
import { PARTI } from "@/domain/secondo-parere/parere";
import { CHIARIMENTO_GIORNI, GIORNI_MAX, QUOTA_SPIEGAZIONE, onorarioRange, quotaCents, totaleMaxCents, totaleMinCents, ONORARIO_SUGGERITO_CENTS } from "@/domain/secondo-parere/prezzi";
import { iniziali, photoUrl, type PublicPhysician, type PublicQa } from "@/domain/secondo-parere/pubblico";
import { SPECIALITA, specialita } from "@/domain/secondo-parere/specialita";
import "@/components/sezioni/tre-momenti.css";
import "./sp.css";

/**
 * I pezzi della sezione «Un secondo parere» (6/12/2026). Tutti senza stato e senza dati dal server: le pagine passano
 * gli specialisti e le domande lette dall'archivio, l'anteprima passa i profili di esempio. Classi in sp.css.
 */

export const PARERE_BASE = "/secondo-parere";
export const RICHIEDI_HREF = "/secondo-parere/richiedi";

const ICONE: Record<string, typeof HeartPulse> = { cardiologia: HeartPulse, endocrinologia: FlaskRound, oncologia: Ribbon, ortopedia: Bone, gastroenterologia: Soup };

export function SpecIcon({ slug }: { slug: string | null | undefined }) {
  const I = (slug && ICONE[slug]) || Stethoscope;
  return <I aria-hidden className="tm-ic" />;
}

/** La firma disegnata a mano, uguale per tutti i fogli d'esempio. */
function Firma() {
  return (
    <svg viewBox="0 0 120 40" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 30c8-14 14-22 18-20s-6 18-2 18 10-16 14-15-3 13 1 13 7-9 10-9 1 7 5 7 6-6 9-6 3 5 7 5 8-4 12-6 10-3 14-4" />
      <path d="M70 34c10 1 26-1 44-4" opacity=".5" />
    </svg>
  );
}

/** Il foglio del parere nell'apertura: forma vera, testo nascosto. */
export function FoglioParere({ attivo }: { attivo: boolean }) {
  return (
    <div className="sp-sheet-wrap" aria-hidden>
      <div className="sp-sheet">
        <p className="sp-sheet-k">
          Secondo parere <i>Cardiologia</i>
        </p>
        <h3>Fibrillazione atriale: ablazione o farmaci?</h3>
        <ol>
          {PARTI.map((p) => (
            <li key={p.key}>
              <b>{p.titolo}</b>
              <span />
              <span />
            </li>
          ))}
        </ol>
        <div className="sp-sign">
          <p>
            <b>Lo specialista</b>
            Firmato e datato
          </p>
          <Firma />
        </div>
      </div>
      <p className="sp-chip-float">
        <i>
          <BadgeCheck className="tm-ic" />
        </i>
        <span>
          Specialista verificato
          <small>Iscritto all’Albo</small>
        </span>
      </p>
      <p className="sp-chip-float sp-chip-float-2">
        <i>
          <Clock className="tm-ic" />
        </i>
        <span>
          {attivo ? `Entro ${GIORNI_MAX} giorni lavorativi` : "Per iscritto"}
          <small>{attivo ? "o ti rimborsiamo" : "nella tua area protetta"}</small>
        </span>
      </p>
    </div>
  );
}

export const PASSI: readonly { t: string; p: string; paga?: boolean }[] = [
  { t: "Scegli la specialità", p: "Cardiologia, endocrinologia, oncologia, ortopedia o gastroenterologia. Non sai quale? Scegli «Non lo so»: ci pensa un nostro medico." },
  { t: "Racconta il tuo caso", p: "Che cosa ti hanno detto, che cosa ti hanno proposto, quali farmaci prendi. E fino a tre domande, con parole tue." },
  { t: "Aggiungi i documenti", p: "Referti, lettere, esami, immagini: anche più di uno. Restano cifrati e li vede solo chi lavora al tuo caso." },
  { t: "Lo specialista accetta", p: "Legge la richiesta e ti dice entro quando risponde. Se manca un documento te lo chiede; se il caso non è suo, te lo dice." },
  { t: "Paghi solo adesso", p: "Vedi nome dello specialista, onorario, quota di servizio e data della risposta. Prima di questo momento non paghi nulla.", paga: true },
  { t: "Ricevi il parere firmato", p: `Per iscritto, in cinque parti, nella tua area protetta. Ti avvisiamo per email. Hai ${CHIARIMENTO_GIORNI} giorni per una domanda di chiarimento, compresa.` },
];

export function Passi({ attivo }: { attivo: boolean }) {
  return (
    <ol className="sp-steps" data-testid="sp-passi">
      {PASSI.map((s, i) => (
        <li key={s.t}>
          <span className="sp-n">{i + 1}</span>
          <b>{s.t}</b>
          <p>{s.p}</p>
          {s.paga && attivo ? <span className="sp-pay">Qui paghi</span> : null}
        </li>
      ))}
    </ol>
  );
}

export function SpecialitaGrid({ attivo }: { attivo: boolean }) {
  return (
    <ul className="sp-spec" data-testid="sp-specialita">
      {SPECIALITA.map((s) => (
        <li key={s.slug} className="contents">
          {attivo ? (
            <Link href={`${PARERE_BASE}/${s.slug}`} data-track={`parere-specialita-${s.slug}`}>
              <span className="sp-spec-ic">
                <SpecIcon slug={s.slug} />
              </span>
              <b>{s.nome}</b>
              <span>{s.ambito}</span>
              <small>
                Esempi e specialisti <ArrowRight aria-hidden className="tm-ic" />
              </small>
            </Link>
          ) : (
            // Spento: le pagine delle specialità non esistono ancora, quindi niente collegamento (prove e2e-vetrina).
            <div>
              <span className="sp-spec-ic">
                <SpecIcon slug={s.slug} />
              </span>
              <b>{s.nome}</b>
              <span>{s.ambito}</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Avatar({ p, large = false }: { p: Pick<PublicPhysician, "id" | "hasPhoto" | "photoVersion" | "fullName">; large?: boolean }) {
  const src = photoUrl(p);
  return (
    <span className={`sp-av${large ? " sp-av-lg" : ""}`}>
      {src ? (
        // Foto caricata dal medico nel suo profilo (decisione di Simone, 6/12/2026): mai foto scelte da noi.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" width={large ? 120 : 68} height={large ? 120 : 68} loading="lazy" />
      ) : (
        <span aria-hidden>{iniziali(p.fullName)}</span>
      )}
    </span>
  );
}

export function EsempioBadge() {
  return (
    <span className="sp-ex" data-testid="sp-esempio">
      <CircleAlert aria-hidden className="tm-ic" /> {ESEMPIO_LABEL}
    </span>
  );
}

export function DocCard({ p, prices, attivo }: { p: PublicPhysician; prices: boolean; attivo: boolean }) {
  const href = `${PARERE_BASE}/specialisti/${p.slug}`;
  return (
    <article className="sp-doc" data-testid="sp-specialista">
      {p.isExample ? <EsempioBadge /> : null}
      <div className="sp-doc-top">
        <Avatar p={p} />
        <div>
          <h3>
            <Link href={href}>{p.displayName}</Link>
          </h3>
          <p className="sp-doc-sp">
            <SpecIcon slug={p.specialtySlug} /> {p.specialty}
          </p>
        </div>
      </div>
      <p className="sp-doc-meta">
        {p.city ? (
          <span>
            <MapPin aria-hidden className="tm-ic" /> {p.city}
          </span>
        ) : null}
        {p.years ? (
          <span>
            <GraduationCap aria-hidden className="tm-ic" /> {p.years} anni di esperienza
          </span>
        ) : null}
        {p.ordine ? (
          <span className="sp-verified">
            <BadgeCheck aria-hidden className="tm-ic" /> Verificato sull’Albo
          </span>
        ) : null}
      </p>
      {p.bio ? <p className="sp-doc-bio">{p.bio}</p> : null}
      {p.cv.temi.length ? (
        <ul className="sp-temi" aria-label="Temi di cui si occupa">
          {p.cv.temi.slice(0, 4).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      ) : null}
      <div className="sp-doc-foot">
        {prices ? (
          <p className="sp-doc-price">
            <b>{formatEuro(p.totalCents)}</b>
            <span>tutto compreso · risponde entro {p.responseDays} {p.responseDays === 1 ? "giorno lavorativo" : "giorni lavorativi"}</span>
          </p>
        ) : (
          <p className="sp-doc-price">
            <span>Risponde entro {p.responseDays} {p.responseDays === 1 ? "giorno lavorativo" : "giorni lavorativi"}</span>
          </p>
        )}
        <div className="sp-doc-acts">
          {attivo && !p.paused ? (
            <Link href={`${RICHIEDI_HREF}?medico=${p.slug}`} className="tm-btn tm-btn-ink" data-track="parere-scegli-medico">
              Chiedi a questo specialista
            </Link>
          ) : p.paused ? (
            <span className="sp-paused">Al momento non accetta nuove richieste</span>
          ) : null}
          <Link href={href} className="sp-more">
            Profilo e curriculum
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DocGrid({ list, prices, attivo, vuoto }: { list: PublicPhysician[]; prices: boolean; attivo: boolean; vuoto?: ReactNode }) {
  if (!list.length)
    return (
      <div className="sp-rule sp-rule-info" data-testid="sp-specialisti-vuoti">
        <UserRoundCheck aria-hidden className="tm-ic" />
        <div>
          {vuoto ?? (
            <p className="tm-lead">
              Gli specialisti compaiono qui uno per uno, appena abbiamo verificato iscrizione all’Albo, assicurazione e contratto. Non pubblichiamo profili inventati. Intanto puoi chiedere il tuo parere scegliendo «Scegliete voi»: lo affidiamo noi allo specialista giusto.
            </p>
          )}
        </div>
      </div>
    );
  return (
    <div className="sp-docs" data-testid="sp-specialisti">
      {list.map((p) => (
        <DocCard key={p.id} p={p} prices={prices} attivo={attivo} />
      ))}
    </div>
  );
}

/** Il parere di esempio, nella stessa forma in cinque parti di quello vero. */
export function LetteraParere({ parere = PARERE_ESEMPIO.parere, titolo = PARERE_ESEMPIO.titolo, specialita: spec = PARERE_ESEMPIO.specialita, firma, esempio = true }: { parere?: typeof PARERE_ESEMPIO.parere; titolo?: string; specialita?: string; firma?: { nome: string; data: string; impronta?: string }; esempio?: boolean }) {
  return (
    <article className="sp-letter" data-testid="sp-lettera">
      {esempio ? <span className="sp-letter-stamp">Esempio, dati inventati</span> : null}
      <header className="sp-letter-h">
        <div>
          <p className="tm-kicker">Secondo parere · {spec}</p>
          <h3>{titolo}</h3>
        </div>
      </header>
      {PARTI.map((p, i) => (
        <section key={p.key} className="sp-letter-sec">
          <h4>
            <i>{i + 1}</i> {p.titolo}
          </h4>
          <p>{parere[p.key]}</p>
        </section>
      ))}
      <footer className="sp-letter-sign">
        <p>
          <b>{firma?.nome ?? "Firma dello specialista"}</b>
          {firma?.data ?? "Data e ora della firma"}
          {firma?.impronta ? (
            <>
              <br />
              Impronta del documento <code>{firma.impronta.slice(0, 16)}</code>
            </>
          ) : null}
        </p>
        <Firma />
      </footer>
    </article>
  );
}

export function PrezzoDueVoci({ prices, attivo, confronto }: { prices: boolean; attivo: boolean; confronto?: string | null }) {
  const q = quotaCents();
  const r = onorarioRange();
  const es = ONORARIO_SUGGERITO_CENTS;
  const pct = Math.round((es / (es + q)) * 100);
  return (
    <div className="sp-pricebox" data-testid="sp-prezzo">
      <div className="sp-bill">
        <p className="tm-kicker">{prices ? `Un esempio con un onorario di ${formatEuro(es)}` : "Due voci, sempre separate"}</p>
        <div className="sp-bill-row">
          <span>
            Onorario dello specialista
            <small>{prices ? `Lo sceglie lo specialista, fra ${formatEuro(r.min)} e ${formatEuro(r.max)}. Lo fattura lui.` : "Lo sceglie lo specialista e lo fattura lui."}</small>
          </span>
          {prices ? <b>{formatEuro(es)}</b> : null}
        </div>
        <div className="sp-bill-row">
          <span>
            Quota di servizio Cura Privata
            <small>{QUOTA_SPIEGAZIONE}</small>
          </span>
          {prices ? <b>{formatEuro(q)}</b> : null}
        </div>
        {prices ? (
          <>
            <div className="sp-bill-row sp-bill-tot">
              <span>Totale, tutto compreso</span>
              <b>{formatEuro(es + q)}</b>
            </div>
            <div className="sp-bar" aria-hidden>
              <i style={{ width: `${pct}%` }} />
              <i style={{ width: `${100 - pct}%` }} />
            </div>
            <p className="sp-bar-leg">
              <span>Allo specialista {pct}%</span>
              <span>Al servizio {100 - pct}%</span>
            </p>
            <p className="sp-compare">
              Con ogni specialista il totale va da {formatEuro(totaleMinCents())} a {formatEuro(totaleMaxCents())}. Lo vedi sul suo profilo prima di scegliere e di nuovo prima di pagare.
              {confronto ? ` ${confronto}` : ""}
            </p>
          </>
        ) : null}
      </div>
      <ul className="sp-guar">
        <li>
          <span>
            <Lock aria-hidden className="tm-ic" />
          </span>
          <div>
            <b>{attivo ? "Paghi solo dopo il sì dello specialista" : "Si pagherà solo dopo il sì dello specialista"}</b>
            <p>Inviare la richiesta è gratis. Se nessuno specialista accetta, non paghi nulla.</p>
          </div>
        </li>
        <li>
          <span>
            <Clock aria-hidden className="tm-ic" />
          </span>
          <div>
            <b>Una data, scritta prima di pagare</b>
            <p>{`Al massimo ${GIORNI_MAX} giorni lavorativi. Se il parere non arriva entro quella data, ti rimborsiamo tutto.`}</p>
          </div>
        </li>
        <li>
          <span>
            <Undo2 aria-hidden className="tm-ic" />
          </span>
          <div>
            <b>Un chiarimento compreso</b>
            <p>{`Entro ${CHIARIMENTO_GIORNI} giorni dal parere puoi fare una domanda in più allo stesso specialista, senza pagare.`}</p>
          </div>
        </li>
      </ul>
    </div>
  );
}

export function Fiducia() {
  const voci = [
    { I: BadgeCheck, t: "Specialisti verificati", p: "Prima di comparire sul sito controlliamo l’iscrizione all’Albo dei medici (FNOMCeO), l’assicurazione professionale e firmiamo un contratto." },
    { I: UserRoundCheck, t: "Nome e cognome, prima di pagare", p: "Sai sempre chi ti risponde: nome, specialità, Ordine di iscrizione e curriculum, scritti dallo specialista." },
    { I: ShieldCheck, t: "Documenti protetti", p: "Sono cifrati e li vede solo chi lavora al tuo caso. Le email ti avvisano e basta: dentro non c’è nessun dato sulla tua salute." },
    { I: Stethoscope, t: "Accanto al tuo medico, non al suo posto", p: "Il parere si basa sui documenti, non è una visita. Lo porti al medico che ti segue, con le domande giuste da fargli." },
  ];
  return (
    <ul className="sp-trust">
      {voci.map(({ I, t, p }) => (
        <li key={t}>
          <I aria-hidden className="tm-ic" />
          <b>{t}</b>
          <p>{p}</p>
        </li>
      ))}
    </ul>
  );
}

export function QaGrid({ list, limit }: { list: PublicQa[]; limit?: number }) {
  const shown = limit ? list.slice(0, limit) : list;
  if (!shown.length)
    return (
      <p className="tm-lead" data-testid="sp-qa-vuote">
        Le prime domande e risposte arriveranno dai pareri veri, solo con il permesso della persona, riscritte senza nessun dato che la renda riconoscibile e rilette dallo specialista che le firma.
      </p>
    );
  return (
    <div className="sp-qa" data-testid="sp-qa">
      {shown.map((q) => (
        <Link key={q.slug} href={`${PARERE_BASE}/domande-e-risposte/${q.slug}`} className="sp-qa-card">
          <small>
            {specialita(q.specialtySlug)?.nome ?? "Secondo parere"}
            {q.isExample ? " · esempio" : ""}
          </small>
          <b>{q.title}</b>
          <p>{q.question}</p>
          <span>{q.physician ? `Risponde ${q.physician.displayName}` : "Risposta firmata dallo specialista"}</span>
        </Link>
      ))}
    </div>
  );
}

export const NON_PER = [
  "Emergenze o sintomi che peggiorano: chiama il 112.",
  "Decisioni da prendere nelle prossime ore: un parere scritto chiede qualche giorno.",
  "Ricette, certificati o la scelta della terapia al posto del medico che ti segue.",
];

export function RegolaNonPer() {
  return (
    <div className="sp-rule" data-testid="sp-non-per">
      <CircleAlert aria-hidden className="tm-ic" />
      <div>
        <h2>Quando il secondo parere non è la strada giusta</h2>
        <ul>
          {NON_PER.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function faqParere(attivo: boolean): { q: string; a: string }[] {
  const q = formatEuro(quotaCents());
  const r = onorarioRange();
  return [
    { q: "Che cos’è un secondo parere?", a: "È l’opinione scritta di uno specialista che non ti ha ancora seguito, su una diagnosi, un esame o una cura che ti hanno proposto. Legge i tuoi documenti e quello che racconti, e risponde alle tue domande. Non è una visita e non sostituisce il medico che ti segue." },
    { q: "Chi sono gli specialisti?", a: "Medici specialisti iscritti all’Ordine, che si iscrivono a Cura Privata con il loro curriculum. Prima di comparire sul sito controlliamo l’iscrizione all’Albo nazionale (FNOMCeO), l’assicurazione professionale e firmiamo un contratto. Nome, cognome e Ordine li leggi prima di pagare." },
    attivo
      ? { q: "Quanto costa?", a: `Due voci, sempre separate: l’onorario dello specialista, che lo sceglie lui fra ${formatEuro(r.min)} e ${formatEuro(r.max)}, e la quota di servizio di Cura Privata, ${q} per tutti. Il totale lo vedi sul profilo dello specialista e di nuovo prima di pagare.` }
      : { q: "Quanto costa?", a: "Due voci, sempre separate: l’onorario dello specialista, che lo sceglie lui, e una quota di servizio di Cura Privata uguale per tutti. I prezzi li pubblichiamo quando il servizio parte; il totale lo vedrai sempre prima di pagare." },
    { q: "Quando pago?", a: "Solo dopo che lo specialista ha letto la richiesta, l’ha accettata e ti ha indicato entro quando risponde. Inviare la richiesta è gratis." },
    { q: "E se il parere arriva in ritardo?", a: `Lo specialista ti indica una data, al massimo ${GIORNI_MAX} giorni lavorativi dal pagamento. Se il parere non arriva entro quella data, ti rimborsiamo tutto. Se lo specialista rinuncia al caso, ti rimborsiamo tutto.` },
    { q: "Non so a quale specialista chiedere.", a: "Scegli «Non lo so» e poi «Scegliete voi»: un medico del nostro gruppo legge la richiesta, senza chiederti nulla in più, e la affida allo specialista più adatto. Prima di pagare vedi a chi è andata." },
    { q: "Posso fare altre domande dopo il parere?", a: `Sì, una domanda di chiarimento allo stesso specialista entro ${CHIARIMENTO_GIORNI} giorni, compresa nel prezzo.` },
    { q: "Chi vede i miei documenti?", a: "Solo lo specialista che li legge e, se scegli «Scegliete voi», il medico che smista la richiesta. Sono cifrati, puoi cancellarli quando vuoi, e nelle email non c’è nessun dato sanitario: solo l’avviso che c’è una novità." },
    ...(attivo ? [] : [{ q: "Quando parte?", a: "Lo stiamo preparando con i primi specialisti. Lascia l’email: ti scriviamo una sola volta, quando si può chiedere il primo parere." }]),
  ];
}

export function FaqParere({ attivo }: { attivo: boolean }) {
  return (
    <div className="sp-faq" data-testid="sp-faq">
      {faqParere(attivo).map((f) => (
        <details key={f.q}>
          <summary>
            {f.q} <Plus aria-hidden className="tm-ic" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function BandaMedici() {
  return (
    <div className="sp-band" data-testid="sp-banda-medici">
      <div>
        <p className="tm-kicker">Sei uno specialista?</p>
        <h2>
          Iscriviti e <em>scegli tu come lavorare.</em>
        </h2>
        <p>Il tuo profilo con curriculum e foto, il tuo onorario, i giorni in cui rispondi e quante richieste accetti a settimana. Ti arrivano casi già ordinati, con i documenti in fila. Iscriversi non costa nulla.</p>
      </div>
      <Link href="/per-i-medici" className="tm-btn tm-btn-mint" data-track="parere-per-i-medici">
        Scopri come funziona <ArrowRight aria-hidden className="tm-ic" />
      </Link>
    </div>
  );
}
