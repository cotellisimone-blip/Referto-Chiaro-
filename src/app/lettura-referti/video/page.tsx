import type { Metadata } from "next";
import { serviceStart } from "@/domain/offerta";
import { readFlags } from "@/lib/feature-flags";
import { VideoPagina } from "@/components/capisci/video-pagina";

export const metadata: Metadata = {
  title: "Come funziona Capisci il referto, in un minuto",
  description: "Il video: carichi il referto, controlli i valori, leggi una frase semplice per ogni esame e lo tieni nel tuo spazio.",
  alternates: { canonical: "/lettura-referti" },
  robots: { index: false, follow: true },
};

/**
 * 15/12/2026: il video della sezione da solo, a tutto schermo, da condividere con un link (WhatsApp, social).
 * Con `?registra=1` diventa il palco per la registrazione in MP4 (scripts/video-capisci.mjs): niente comandi, tempo da fuori.
 */
export default function VideoCapisciPage() {
  const start = serviceStart("capisci");
  return <VideoPagina ctaHref={start.href} ctaLabel={readFlags().vetrina ? start.label : "Carica il tuo referto"} />;
}
