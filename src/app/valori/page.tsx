import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PageLd } from "@/components/site/page-ld";
import { VALORI, valoreHref } from "@/content/valori";
import { getGuide } from "@/content/guides";
import { GUIDE_CATEGORIES } from "@/content/guides/schema";
import { pageTitle } from "@/lib/seo";

/** 5/12/2026 (punto 3 dei «20 punti»): l'indice dei valori alti o bassi, per argomento come le guide. */
export const metadata: Metadata = {
  title: pageTitle("Valori alti o bassi nelle analisi del sangue"),
  description: "TSH alto, ferritina bassa, PCR alta, colesterolo LDL alto e altri: che cosa vuol dire in generale un valore fuori dall'intervallo e che cosa chiedere al medico.",
  alternates: { canonical: "/valori" },
};

export default function Page() {
  const gruppi = new Map<string, typeof VALORI>();
  for (const v of VALORI) {
    const cat = getGuide(v.guida)?.category ?? "come-leggere";
    gruppi.set(cat, [...(gruppi.get(cat) ?? []), v]);
  }
  const ordine = Object.keys(GUIDE_CATEGORIES).filter((c) => gruppi.has(c));
  return (
    <>
      <PageLd path="/valori" meta={metadata} name="Valori alti o bassi" />
      <PageHeader eyebrow="Valori alti o bassi" title="Un valore fuori dall'intervallo? Partiamo da qui." lead="Cerca il valore che hai letto sul foglio. Ti spieghiamo in generale che cosa vuol dire, che cosa considera il medico e che cosa chiedergli. Che cosa vale per te lo dice lui.">
        {null}
      </PageHeader>
      {ordine.map((cat, i) => (
        <Section key={cat} id={cat} tone={i % 2 ? "mist" : "canvas"} title={`${GUIDE_CATEGORIES[cat as keyof typeof GUIDE_CATEGORIES].title}.`} size="md">
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-3" data-testid="valori-elenco">
            {gruppi.get(cat)!.map((v) => (
              <li key={v.slug}>
                <Link prefetch={false} href={valoreHref(v.slug)} className="tile-card flex min-h-16 items-center justify-between gap-3 no-underline">
                  <span className="tile-card-title">{v.nome}</span>
                  <ArrowRight aria-hidden className="h-5 w-5 shrink-0 text-teal" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
