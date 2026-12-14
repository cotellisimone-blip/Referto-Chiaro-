import { OG_SIZE, ogImage } from "@/lib/og";
import { STRESS_TUTTI, getStressAutovalutazione, getStressPagina } from "@/content/stress";

export const alt = "Lo stress, spiegato bene · Cura Privata";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return STRESS_TUTTI.map((argomento) => ({ argomento }));
}

/** 11/12/2026: l'immagine di condivisione delle pagine della sezione stress. */
export default async function OpenGraphImage({ params }: { params: Promise<{ argomento: string }> }) {
  const { argomento } = await params;
  const p = getStressPagina(argomento);
  const a = p ? undefined : getStressAutovalutazione(argomento);
  const title = p ? p.porta : a ? a.titolo : "Lo stress";
  const lead = a ? "Domande scritte da noi, con le fonti. Non danno una diagnosi." : "Che cosa succede, che cosa aiuta e quando chiedere aiuto.";
  return ogImage({ eyebrow: "Lo stress, spiegato bene", title, lead, color: "#3a2347" });
}
