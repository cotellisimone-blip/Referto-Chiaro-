import { OG_SIZE, ogImage } from "@/lib/og";
import { VALORI, getValore } from "@/content/valori";

export const alt = "Valori alti o bassi · Cura Privata";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return VALORI.map((v) => ({ slug: v.slug }));
}

/** 5/12/2026 (venti punti, punto 3): un'immagine di condivisione per ogni pagina «valore alto o basso». */
export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getValore(slug);
  return ogImage({ eyebrow: "Valori alti o bassi", title: v ? v.nome : "Cura Privata", lead: "Che cosa può voler dire e che cosa chiedere al medico.", color: "#0C3340" });
}
