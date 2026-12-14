import { OG_SIZE, ogImage } from "@/lib/og";
import { ESAMI_PAGINE, getEsamiPagina } from "@/content/esami";

export const alt = "Esami di base · Cura Privata";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return ESAMI_PAGINE.map((p) => ({ argomento: p.slug }));
}

/** 14/12/2026: l'immagine di condivisione delle pagine della sezione «Esami di base». */
export default async function OpenGraphImage({ params }: { params: Promise<{ argomento: string }> }) {
  const { argomento } = await params;
  const p = getEsamiPagina(argomento);
  return ogImage({ eyebrow: "Esami di base", title: p ? p.porta : "Esami di base", lead: "Quali esami chiedere al medico, come prepararsi, quanto costano. Gratis.", color: "#00665f" });
}
