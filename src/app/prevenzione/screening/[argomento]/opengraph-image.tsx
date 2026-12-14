import { OG_SIZE, ogImage } from "@/lib/og";
import { SCREENING_PAGINE, getScreeningPagina } from "@/content/screening";

export const alt = "Gli screening, spiegati bene · Cura Privata";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return SCREENING_PAGINE.map((p) => ({ argomento: p.slug }));
}

/** 12/12/2026: l'immagine di condivisione delle pagine della sezione screening. */
export default async function OpenGraphImage({ params }: { params: Promise<{ argomento: string }> }) {
  const { argomento } = await params;
  const p = getScreeningPagina(argomento);
  return ogImage({ eyebrow: "Gli screening, spiegati bene", title: p ? p.porta : "Gli screening", lead: "Per chi, ogni quanto, com'è l'esame e che cosa succede dopo. Gratis.", color: "#54468a" });
}
