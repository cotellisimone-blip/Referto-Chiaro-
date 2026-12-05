import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, HelpCircle, ListChecks } from "lucide-react";
import { VALORI, getValore, valoreHref } from "@/content/valori";
import { getGuide } from "@/content/guides";
import { Breadcrumbs } from "@/components/guide/breadcrumbs";
import { ReviewNotice } from "@/components/guide/review-notice";
import { ContextualCta } from "@/components/offerta/contextual-cta";
import { FaqList } from "@/components/ui/faq-list";
import { CondividiWhatsapp } from "@/components/ui/condividi-whatsapp";
import { PrintButton } from "@/components/content/reading-tools";
import { revisioneDi, revisioneLd } from "@/content/revisione-medica";
import { NOINDEX_DRAFT, absoluteUrl, breadcrumbLd, indexingEnabled, jsonLd, pageTitle, valoreIndexable } from "@/lib/seo";

/**
 * 5/12/2026 (punto 3 dei «20 punti»): una pagina per ogni valore che la gente cerca («TSH alto»). In cima la risposta
 * breve (punto 4: è il formato che Google e gli assistenti citano), poi fattori, esami letti insieme, quando non
 * aspettare, domande per il medico e, in fondo, la lettura del proprio referto.
 */
export function generateStaticParams() {
  return VALORI.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getValore(slug);
  if (!v) return {};
  return {
    title: pageTitle(v.seoTitle),
    description: v.metaDescription,
    alternates: { canonical: absoluteUrl(valoreHref(v.slug)) },
    openGraph: { title: v.seoTitle, description: v.metaDescription, type: "article", locale: "it_IT" },
    ...(indexingEnabled() && !valoreIndexable(v) ? { robots: NOINDEX_DRAFT } : {}),
  };
}

export default async function ValorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getValore(slug);
  if (!v) notFound();
  const guida = getGuide(v.guida);
  const opposto = VALORI.find((x) => x.guida === v.guida && x.slug !== v.slug);
  const insieme = v.insieme.map((i) => ({ ...i, g: getGuide(i.guida) })).filter((i) => i.g);
  const path = valoreHref(v.slug);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: v.seoTitle,
      headline: v.seoTitle,
      description: v.metaDescription,
      inLanguage: "it",
      dateModified: v.aggiornato,
      url: absoluteUrl(path),
      about: { "@type": "MedicalTest", name: guida?.examName ?? v.nome },
      publisher: { "@type": "Organization", name: "Cura Privata" },
      ...revisioneLd(revisioneDi(v.aggiornato)),
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ q: `${v.nome}: che cosa vuol dire?`, a: v.risposta }, ...v.faq].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    breadcrumbLd([{ name: "Valori alti o bassi", path: "/valori" }, { name: v.nome, path }]),
  ];
  return (
    <div className="article-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <article className="container-rc article-body">
        <Breadcrumbs items={[{ name: "Valori alti o bassi", path: "/valori" }, { name: v.nome, path }]} />
        <header className="mt-8 max-w-3xl">
          <p className="eyebrow">{guida?.examName ?? "Esame"} · valore {v.direzione}</p>
          <h1 className="page-title page-title-sm mt-4">{v.nome}: che cosa vuol dire</h1>
        </header>
        {/* La risposta breve: 35-75 parole, subito sotto il titolo. */}
        <section aria-labelledby="risposta-titolo" className="guide-brief mt-6 max-w-3xl rounded-[var(--radius-xl)] border border-line bg-paper p-6 shadow-[var(--shadow-lift)] sm:p-8" data-testid="risposta-breve">
          <h2 id="risposta-titolo" className="eyebrow">
            In breve
          </h2>
          <p className="mt-3 text-[1.1875rem] leading-relaxed text-ink">{v.risposta}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link prefetch={false} href={`/strumenti/domande-per-il-medico?esami=${v.guida}`} className="btn btn-primary no-print">
              <ListChecks aria-hidden className="h-5 w-5" /> Prepara le domande per il medico
            </Link>
            <CondividiWhatsapp testo={`${v.nome}: che cosa vuol dire, spiegato semplice.`} url={absoluteUrl(path)} />
          </div>
        </section>
        <div className="mt-6 max-w-3xl">
          <ReviewNotice lastUpdated={v.aggiornato} />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="guide-prose max-w-3xl">
            <section aria-labelledby="vuol-dire-titolo">
              <h2 id="vuol-dire-titolo" className="guide-h2">
                Che cosa vuol dire, in generale
              </h2>
              <div className="mt-4 space-y-4">
                {v.cheCosaVuolDire.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </section>
            <section aria-labelledby="cause-titolo">
              <h2 id="cause-titolo" className="guide-h2">
                Che cosa considera il medico
              </h2>
              <p className="mt-3 text-ink-soft">Prima le cose più comuni e innocue, poi le situazioni da approfondire. Quale vale per te lo dice solo il medico.</p>
              <ul className="dot-list mt-4">
                {v.cause.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="insieme-titolo">
              <h2 id="insieme-titolo" className="guide-h2">
                Gli esami che si leggono insieme
              </h2>
              <ul className="link-list mt-4">
                {insieme.map((i) => (
                  <li key={i.guida}>
                    <Link prefetch={false} href={`/guide/${i.guida}`} className="link font-semibold">
                      {i.g!.examName}
                    </Link>
                    <span className="text-ink-soft">: {i.perche}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="non-aspettare-titolo" className="guide-box guide-box-warm" data-testid="quando-non-aspettare">
              <h2 id="non-aspettare-titolo" className="guide-h2 flex items-center gap-2.5">
                <AlertTriangle aria-hidden /> Quando non aspettare
              </h2>
              <ul className="dot-list mt-4">
                {v.quandoNonAspettare.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="domande-titolo" className="guide-box">
              <h2 id="domande-titolo" className="guide-h2 flex items-center gap-2.5">
                <ListChecks aria-hidden /> Domande da portare al medico
              </h2>
              <ol className="num-list mt-5">
                {v.domande.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
              <div className="mt-5 flex flex-wrap gap-3">
                <PrintButton label="Stampa la pagina" />
              </div>
            </section>
            <ContextualCta category={guida?.category ?? null} slug={v.guida} />
            <section aria-labelledby="faq-titolo">
              <h2 id="faq-titolo" className="guide-h2 flex items-center gap-2.5">
                <HelpCircle aria-hidden /> Domande frequenti
              </h2>
              <div className="mt-5">
                <FaqList items={v.faq} />
              </div>
            </section>
            {guida?.sources.length ? (
              <section aria-labelledby="fonti-titolo">
                <h2 id="fonti-titolo" className="text-xl font-extrabold text-ink">
                  Fonti consultate
                </h2>
                <ul className="link-list mt-2">
                  {guida.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} className="link" rel="noopener noreferrer">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
          <aside className="no-print space-y-6 lg:sticky lg:top-28 lg:self-start" aria-label="Collegamenti">
            {guida ? (
              <div className="side-card">
                <p className="side-card-title">L&apos;esame, spiegato</p>
                <p className="mt-1.5 text-base text-ink-soft">Che cosa misura, come si legge, che cosa lo influenza.</p>
                <Link prefetch={false} href={`/guide/${guida.slug}`} className="btn btn-secondary btn-sm mt-4 w-full">
                  Guida: {guida.examName} <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </div>
            ) : null}
            {opposto ? (
              <div className="side-card">
                <p className="side-card-title">Il contrario</p>
                <Link prefetch={false} href={valoreHref(opposto.slug)} className="link mt-1 inline-flex min-h-11 items-center">
                  {opposto.nome}: che cosa vuol dire
                </Link>
              </div>
            ) : null}
            <div className="side-card">
              <p className="side-card-title">Altri valori</p>
              <Link prefetch={false} href="/valori" className="link mt-1 inline-flex min-h-11 items-center">
                Tutti i valori alti o bassi
              </Link>
            </div>
          </aside>
        </div>
        <p className="print-only print-foot">
          Stampato da Cura Privata · «{v.nome}», {absoluteUrl(path).replace(/^https?:\/\//, "")}. Informazioni generali: che cosa significa un valore per te lo dice il tuo medico. Per un&apos;urgenza chiama il 112.
        </p>
      </article>
    </div>
  );
}
