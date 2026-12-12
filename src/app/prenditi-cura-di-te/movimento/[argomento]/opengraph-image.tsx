import { OG_SIZE, ogImage } from "@/lib/og";
import { MOVIMENTO_TUTTI, getMovimentoAutovalutazione, getMovimentoPagina } from "@/content/movimento";

export const alt = "Il movimento, spiegato bene · Cura Privata";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return MOVIMENTO_TUTTI.map((argomento) => ({ argomento }));
}

/** 12/12/2026: l'immagine di condivisione delle pagine della sezione movimento. */
export default async function OpenGraphImage({ params }: { params: Promise<{ argomento: string }> }) {
  const { argomento } = await params;
  const p = getMovimentoPagina(argomento);
  const a = p ? undefined : getMovimentoAutovalutazione(argomento);
  const title = p ? p.porta : a ? a.titolo : "Il movimento";
  const lead = a ? "Domande scritte da noi, con le fonti. Non danno una diagnosi." : "Da dove partire, che cosa aiuta e quando parlarne con il medico.";
  return ogImage({ eyebrow: "Il movimento, spiegato bene", title, lead, color: "#11655e" });
}
