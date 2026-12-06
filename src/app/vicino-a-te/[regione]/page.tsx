import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { metaDescription, pageTitle } from "@/lib/seo";
import "@/components/strumenti-salute/strumenti.css";
import "@/components/vicino/vicino.css";
import { RegioneContenuto } from "@/components/vicino/regione-pagina";
import { REGIONI, getRegione } from "@/content/regioni";

/**
 * Una pagina per Regione (5/12/2026, «60 miglioramenti» 3.20): «Prenotare esami in Lombardia», con il CUP online, il
 * Fascicolo, il 116117 e le regole nazionali (tempi d'attesa, esenzioni, pronto soccorso). Gli indirizzi sono quelli
 * verificati in src/content/regioni.ts; niente numeri di telefono che non abbiamo controllato.
 */
export function generateStaticParams() {
  return REGIONI.map((r) => ({ regione: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ regione: string }> }): Promise<Metadata> {
  const { regione } = await params;
  const r = getRegione(regione);
  if (!r) return {};
  return {
    title: pageTitle(`Prenotare esami ${r.in}: CUP online, Fascicolo, guardia medica`),
    description: metaDescription(`${r.nome}: dove prenotare esami e visite online, come entrare nel Fascicolo sanitario, la guardia medica e il 116117, i tempi d'attesa e le esenzioni dal ticket. Gratis.`),
    alternates: { canonical: `/vicino-a-te/${r.slug}` },
  };
}

export default async function RegionePage({ params }: { params: Promise<{ regione: string }> }) {
  const { regione } = await params;
  const r = getRegione(regione);
  if (!r) notFound();
  return <RegioneContenuto r={r} />;
}
