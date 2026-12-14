import { OG_SIZE, ogImage } from "@/lib/og";
import { ALIM_PAGINE, getAlimPagina } from "@/content/alimentazione";

export const alt = "Alimentazione, una settimana alla volta · Cura Privata";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return ALIM_PAGINE.map((p) => ({ argomento: p.slug }));
}

/** 11/12/2026: l'immagine di condivisione delle tappe e delle diete. */
export default async function OpenGraphImage({ params }: { params: Promise<{ argomento: string }> }) {
  const { argomento } = await params;
  const p = getAlimPagina(argomento);
  const eyebrow = p?.tipo === "tappa" ? `Alimentazione · Tappa ${p.numero} di 12` : "Alimentazione · Diete e regimi";
  const title = p ? p.porta : "Alimentazione";
  const lead = p?.tipo === "dieta" ? "Che cosa si mangia, che cosa dicono gli studi, chi ne parla prima con il medico." : "Un piccolo impegno a settimana, senza calorie da contare.";
  return ogImage({ eyebrow, title, lead, color: "#0C3340" });
}
