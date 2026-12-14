import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "Un secondo parere: un altro specialista ti risponde per iscritto · Cura Privata";
export const size = OG_SIZE;
export const contentType = "image/png";

/** 6/12/2026: immagine di condivisione della pagina del secondo parere (WhatsApp, Facebook). Nessun prezzo: cambia con l'onorario. */
export default function OpenGraphImage() {
  return ogImage({ eyebrow: "4 · Un secondo parere", title: "Un altro specialista,", accent: "che ti risponde per iscritto.", lead: "Carichi i referti, racconti che cosa ti hanno detto, fai le tue domande. Paghi solo dopo il suo sì.", color: "#0C4A5C" });
}
