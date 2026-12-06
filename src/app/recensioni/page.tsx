import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { Star } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PageLd } from "@/components/site/page-ld";
import { MIN_PER_MEDIA, recensioniPubbliche } from "@/domain/recensioni/repository";
import { pageTitle } from "@/lib/seo";

/**
 * 5/12/2026 (punto 16 dei «20 punti»): le recensioni vere, una per una. Nessuna inventata, nessuna scelta per far
 * bella figura: si pubblicano tutte quelle con il permesso della persona, dopo una lettura per togliere dati sanitari.
 * Niente dati strutturati con le stelle: Google non li accetta per le recensioni scritte sul proprio sito.
 */
export const metadata: Metadata = {
  title: pageTitle("Recensioni di chi ha usato Cura Privata"),
  description: "Le opinioni vere di chi ha fatto spiegare un referto con Cura Privata. Pubblichiamo solo quelle con il permesso della persona, con il nome di battesimo.",
  alternates: { canonical: "/recensioni" },
};

async function Elenco() {
  await connection();
  const r = await recensioniPubbliche(60);
  if (!r.length)
    return (
      <p className="lead max-w-[42rem]" data-testid="recensioni-vuote">
        Non ci sono ancora recensioni da mostrare: Cura Privata è appena nata. Non ne scriviamo di finte. Le prime arriveranno da chi prova il servizio, e le pubblicheremo tutte, anche quelle con un voto basso.
      </p>
    );
  const media = r.reduce((a, x) => a + x.stelle, 0) / r.length;
  return (
    <>
      {r.length >= MIN_PER_MEDIA ? (
        <p className="mb-6 text-xl font-bold text-ink" data-testid="recensioni-media">
          Voto medio {media.toLocaleString("it-IT", { maximumFractionDigits: 1 })} su 5, da {r.length} recensioni.
        </p>
      ) : null}
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2" data-testid="recensioni-elenco">
        {r.map((x) => (
          <li key={x.id} className="tile-card flex-col">
            <p className="flex gap-0.5" aria-label={`${x.stelle} stelle su 5`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} aria-hidden className={`h-5 w-5 ${n <= x.stelle ? "fill-[var(--color-teal)] text-teal" : "text-muted"}`} />
              ))}
            </p>
            <p className="mt-2 text-[1.0625rem] text-ink">«{x.testo}»</p>
            <p className="mt-2 text-base text-muted">
              {x.nome ?? "Anonimo"}, {x.mese}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Page() {
  return (
    <>
      <PageLd path="/recensioni" meta={metadata} name="Recensioni" />
      <PageHeader eyebrow="Recensioni" title="Che cosa dice chi l'ha provato." lead="Solo opinioni vere, di persone che hanno fatto spiegare un loro referto. Le pubblichiamo tutte, con il loro permesso.">
        {null}
      </PageHeader>
      <Section id="elenco" title="Le recensioni." size="md">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-mist" aria-busy="true" />}>
          <Elenco />
        </Suspense>
        <p className="mt-8 text-lg text-ink-soft">
          Hai già ricevuto un report? <Link href="/area-personale/recensione" className="link">Lascia la tua opinione</Link>.
        </p>
      </Section>
    </>
  );
}
