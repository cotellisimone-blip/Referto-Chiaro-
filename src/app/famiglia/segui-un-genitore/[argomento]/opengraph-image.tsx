import { OG_SIZE, ogImage } from "@/lib/og";
import { GENITORE_PAGINE, getGenitorePagina } from "@/content/genitore";

export const alt = "Segui un genitore · Cura Privata";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return GENITORE_PAGINE.map((p) => ({ argomento: p.slug }));
}

/** 12/12/2026: l'immagine di condivisione delle pagine della sezione «Segui un genitore». */
export default async function OpenGraphImage({ params }: { params: Promise<{ argomento: string }> }) {
  const { argomento } = await params;
  const p = getGenitorePagina(argomento);
  return ogImage({ eyebrow: "Segui un genitore", title: p ? p.porta : "Segui un genitore", lead: "Le carte, le medicine, la casa, gli aiuti: che cosa fare, in ordine. Gratis.", color: "#5f5433" });
}
