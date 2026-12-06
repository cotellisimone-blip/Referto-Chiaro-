import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Briefcase, CircleCheck, FileText, GraduationCap, MapPin, BadgeCheck, Clock } from "lucide-react";
import { formatEuro } from "@/domain/offerta";
import { quotaCents, vociLabel } from "@/domain/secondo-parere/prezzi";
import type { PublicPhysician, PublicQa } from "@/domain/secondo-parere/pubblico";
import { SPECIALITA, specialita, type Specialita } from "@/domain/secondo-parere/specialita";
import { Avatar, EsempioBadge, PARERE_BASE, RICHIEDI_HREF, RegolaNonPer, SpecIcon } from "./parts";
import "./sp.css";

/** Le pagine interne del secondo parere: viste senza dati dal server, usate dal sito e dall'anteprima. */

export function SpHero({ crumbs, kicker, title, lead, children }: { crumbs: { href: string; label: string }[]; kicker: ReactNode; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="sp-hero sp-hero-sm">
      <div className="tm-wrap">
        <nav aria-label="Sei qui" className="sp-crumb">
          {crumbs.map((c, i) => (
            <span key={c.href}>
              <Link href={c.href}>{c.label}</Link>
              {i < crumbs.length - 1 ? <span aria-hidden> ›</span> : null}
            </span>
          ))}
        </nav>
        <p className="sp-tag">{kicker}</p>
        <h1>{title}</h1>
        {lead ? <p className="tm-lead">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

const BASE_CRUMBS = [
  { href: "/", label: "Home" },
  { href: PARERE_BASE, label: "Un secondo parere" },
];

export function SpecialitaView({ s, attivo, specialisti, domande }: { s: Specialita; attivo: boolean; specialisti: ReactNode; domande: ReactNode }) {
  return (
    <div className="tm ds sp-page">
      <SpHero
        crumbs={BASE_CRUMBS}
        kicker={
          <>
            <b>
              <SpecIcon slug={s.slug} />
            </b>{" "}
            {s.nome}
          </>
        }
        title={
          <>
            Secondo parere in {s.nome.toLowerCase()}, <em>per iscritto.</em>
          </>
        }
        lead={`${s.ambito} Racconti il tuo caso, aggiungi i documenti e fai le tue domande: ${s.chi} ${attivo ? "ti risponde" : "ti risponderà"} con un parere firmato.`}
      >
        {attivo ? (
          <div className="sp-buy">
            <Link href={`${RICHIEDI_HREF}?specialita=${s.slug}`} className="tm-btn tm-btn-mint" data-track={`cta-parere-${s.slug}`}>
              Chiedi un parere in {s.nome.toLowerCase()} <ArrowRight aria-hidden className="tm-ic" />
            </Link>
          </div>
        ) : null}
      </SpHero>
      <section className="sp-sec" aria-labelledby="sp-sp-es">
        <div className="tm-wrap sp-two">
          <div>
            <p className="tm-kicker">Domande che arrivano spesso</p>
            <h2 id="sp-sp-es">
              Per esempio, <em>così.</em>
            </h2>
            <ul className="sp-esempi mt-6">
              {s.esempi.map((e) => (
                <li key={e}>«{e}»</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="tm-kicker">Che cosa allegare</p>
            <h2>
              I documenti <em>che di solito servono.</em>
            </h2>
            <ul className="sp-docs-list mt-6">
              {s.documenti.map((d) => (
                <li key={d}>
                  <FileText aria-hidden className="tm-ic" /> {d}
                </li>
              ))}
            </ul>
            <p className="tm-note">Se manca qualcosa, lo specialista te lo chiede prima di accettare. Non paghi finché non accetta.</p>
          </div>
        </div>
      </section>
      <section className="sp-sec sp-sec-alt" aria-labelledby="sp-sp-chi">
        <div className="tm-wrap">
          <div className="sp-sec-h sp-sec-h-1">
            <div>
              <p className="tm-kicker">Gli specialisti</p>
              <h2 id="sp-sp-chi">
                In {s.nome.toLowerCase()}, <em>oggi.</em>
              </h2>
            </div>
          </div>
          {specialisti}
        </div>
      </section>
      <section className="sp-sec" aria-labelledby="sp-sp-qa">
        <div className="tm-wrap">
          <div className="sp-sec-h sp-sec-h-1">
            <div>
              <p className="tm-kicker">Domande e risposte</p>
              <h2 id="sp-sp-qa">
                Dubbi di altri, <em>in {s.nome.toLowerCase()}.</em>
              </h2>
            </div>
          </div>
          {domande}
          <div className="mt-10">
            <RegolaNonPer />
          </div>
        </div>
      </section>
      <AltreSpecialita current={s.slug} />
    </div>
  );
}

function AltreSpecialita({ current }: { current?: string }) {
  return (
    <section className="sp-sec sp-sec-alt sp-sec-tight" aria-label="Altre specialità" style={{ paddingTop: 56 }}>
      <div className="tm-wrap">
        <nav className="sp-filters" aria-label="Altre specialità">
          {SPECIALITA.filter((x) => x.slug !== current).map((x) => (
            <Link key={x.slug} href={`${PARERE_BASE}/${x.slug}`}>
              {x.nome}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function SpecialistiView({ current, children }: { current: string | null; children: ReactNode }) {
  const s = specialita(current);
  return (
    <div className="tm ds sp-page">
      <SpHero
        crumbs={BASE_CRUMBS}
        kicker="Gli specialisti"
        title={
          <>
            Chi ti può rispondere, <em>con nome e cognome.</em>
          </>
        }
        lead="Ogni profilo lo scrive lo specialista: curriculum, temi di cui si occupa, onorario e tempi di risposta. Compare qui solo dopo che abbiamo verificato iscrizione all’Albo, assicurazione e contratto."
      />
      <section className="sp-sec" aria-label="Elenco degli specialisti">
        <div className="tm-wrap">
          <nav className="sp-filters" aria-label="Filtra per specialità">
            <Link href={`${PARERE_BASE}/specialisti`} aria-current={!s ? "page" : undefined}>
              Tutte
            </Link>
            {SPECIALITA.map((x) => (
              <Link key={x.slug} href={`${PARERE_BASE}/specialisti?specialita=${x.slug}`} aria-current={s?.slug === x.slug ? "page" : undefined}>
                {x.nome}
              </Link>
            ))}
          </nav>
          {children}
        </div>
      </section>
    </div>
  );
}

export function ProfiloView({ p, prices, attivo }: { p: PublicPhysician; prices: boolean; attivo: boolean }) {
  const s = specialita(p.specialtySlug);
  return (
    <div className="tm ds sp-page">
      <SpHero
        crumbs={[...BASE_CRUMBS, { href: `${PARERE_BASE}/specialisti`, label: "Specialisti" }]}
        kicker={
          <>
            <b>
              <SpecIcon slug={p.specialtySlug} />
            </b>{" "}
            {p.specialty}
          </>
        }
        title={p.displayName}
        lead={[p.workplace, p.city].filter(Boolean).join(" · ") || undefined}
      />
      <section className="sp-sec" aria-label="Profilo">
        <div className="tm-wrap sp-prof">
          <div className="sp-prof-main">
            {p.isExample ? <EsempioBadge /> : null}
            {p.bio ? <p className="tm-lead" style={{ maxWidth: "44rem" }}>{p.bio}</p> : null}
            <div className="sp-cv" data-testid="sp-cv">
              {p.cv.temi.length ? (
                <>
                  <h3>Di che cosa si occupa</h3>
                  <ul className="sp-temi">
                    {p.cv.temi.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {p.cv.formazione.length ? (
                <>
                  <h3>
                    <GraduationCap aria-hidden className="tm-ic" /> Formazione
                  </h3>
                  <ul>
                    {p.cv.formazione.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {p.cv.esperienze.length ? (
                <>
                  <h3>
                    <Briefcase aria-hidden className="tm-ic" /> Esperienza
                  </h3>
                  <ul>
                    {p.cv.esperienze.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
            <p className="tm-note mt-8">Il curriculum lo scrive lo specialista. Noi verifichiamo l’iscrizione all’Albo e l’assicurazione prima di pubblicare il profilo.</p>
          </div>
          <aside className="sp-prof-card" data-testid="sp-profilo-scheda">
            <Avatar p={p} large />
            <p className="mt-4 font-bold text-lg">{p.displayName}</p>
            <p className="sp-doc-sp">{p.specialty}</p>
            <ul className="sp-docs-list mt-4">
              {p.city ? (
                <li>
                  <MapPin aria-hidden className="tm-ic" /> {p.city}
                </li>
              ) : null}
              {p.years ? (
                <li>
                  <GraduationCap aria-hidden className="tm-ic" /> {p.years} anni di esperienza
                </li>
              ) : null}
              <li>
                <Clock aria-hidden className="tm-ic" /> Risponde entro {p.responseDays} {p.responseDays === 1 ? "giorno lavorativo" : "giorni lavorativi"}
              </li>
              {p.ordine ? (
                <li>
                  <BadgeCheck aria-hidden className="tm-ic" /> {p.ordine}
                </li>
              ) : null}
            </ul>
            {prices ? (
              <div className="sp-doc-price mt-6">
                <b>{formatEuro(p.totalCents)}</b>
                <span>{vociLabel(p.feeCents)}</span>
              </div>
            ) : null}
            {attivo && !p.paused ? (
              <Link href={`${RICHIEDI_HREF}?medico=${p.slug}`} className="tm-btn tm-btn-ink mt-6 w-full justify-center" data-track="parere-scegli-medico-profilo">
                Chiedi a questo specialista
              </Link>
            ) : p.paused ? (
              <p className="sp-paused mt-6">Al momento non accetta nuove richieste.</p>
            ) : null}
            <p className="tm-fine mt-3">
              <CircleCheck aria-hidden className="tm-ic inline" /> Paghi solo dopo che ha accettato il caso.
            </p>
          </aside>
        </div>
      </section>
      {s ? <AltreSpecialita current={undefined} /> : null}
    </div>
  );
}

export function DomandeView({ current, children }: { current: string | null; children: ReactNode }) {
  const s = specialita(current);
  return (
    <div className="tm ds sp-page">
      <SpHero
        crumbs={BASE_CRUMBS}
        kicker="Domande e risposte"
        title={
          <>
            Dubbi di altri, <em>risposte firmate.</em>
          </>
        }
        lead="Ogni voce nasce da un parere vero, pubblicata solo con il permesso della persona, riscritta perché nessuno sia riconoscibile e riletta dallo specialista che la firma. Non è un forum: non si commenta, e nessuna risposta vale per il tuo caso."
      />
      <section className="sp-sec" aria-label="Elenco delle domande">
        <div className="tm-wrap">
          <nav className="sp-filters" aria-label="Filtra per specialità">
            <Link href={`${PARERE_BASE}/domande-e-risposte`} aria-current={!s ? "page" : undefined}>
              Tutte
            </Link>
            {SPECIALITA.map((x) => (
              <Link key={x.slug} href={`${PARERE_BASE}/domande-e-risposte?specialita=${x.slug}`} aria-current={s?.slug === x.slug ? "page" : undefined}>
                {x.nome}
              </Link>
            ))}
          </nav>
          {children}
        </div>
      </section>
    </div>
  );
}

export function DomandaView({ q, attivo }: { q: PublicQa; attivo: boolean }) {
  const s = specialita(q.specialtySlug);
  return (
    <div className="tm ds sp-page">
      <SpHero crumbs={[...BASE_CRUMBS, { href: `${PARERE_BASE}/domande-e-risposte`, label: "Domande e risposte" }]} kicker={s?.nome ?? "Secondo parere"} title={q.title} />
      <section className="sp-sec" aria-label="Domanda e risposta">
        <div className="tm-wrap sp-qa-full" data-testid="sp-domanda">
          {q.isExample ? <EsempioBadge /> : null}
          <h2>La domanda</h2>
          <p>{q.question}</p>
          <h2>La risposta</h2>
          <p>{q.answer}</p>
          <p className="tm-note mt-6">
            {q.physician ? (
              <>
                Risponde{" "}
                {q.physician.slug ? <Link href={`${PARERE_BASE}/specialisti/${q.physician.slug}`} className="link">{q.physician.displayName}</Link> : q.physician.displayName}, {q.physician.specialty}.{" "}
              </>
            ) : null}
            È una risposta generale su un caso altrui, riscritto: non vale per il tuo caso e non sostituisce il medico che ti segue.
          </p>
          {attivo ? (
            <div className="sp-band mt-10">
              <div>
                <p className="tm-kicker">Hai un dubbio simile?</p>
                <h2>
                  Chiedi un parere <em>sul tuo caso.</em>
                </h2>
                <p>{`Onorario dello specialista più ${formatEuro(quotaCents())} di servizio. Paghi solo dopo il suo sì.`}</p>
              </div>
              <Link href={`${RICHIEDI_HREF}?specialita=${q.specialtySlug}`} className="tm-btn tm-btn-mint">
                Chiedi il tuo parere <ArrowRight aria-hidden className="tm-ic" />
              </Link>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
