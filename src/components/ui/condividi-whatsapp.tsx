import { MessageCircle } from "lucide-react";
import { clsx } from "clsx";

/**
 * 5/12/2026 (punto 15 dei «20 punti»): condividere su WhatsApp con un tocco. Gli italiani sopra i 55 anni leggono
 * WhatsApp molto più dell'email. Nessun dato della persona: solo il testo scritto qui e l'indirizzo della pagina,
 * con utm_source=wa per sapere (in totale, mai per persona) quante visite arrivano da lì.
 */
export function whatsappHref(testo: string, url?: string): string {
  const u = url ? `${url}${url.includes("?") ? "&" : "?"}utm_source=wa` : "";
  return `https://wa.me/?text=${encodeURIComponent(u ? `${testo} ${u}` : testo)}`;
}

export function CondividiWhatsapp({ testo, url, label = "Manda su WhatsApp", className }: { testo: string; url?: string; label?: string; className?: string }) {
  return (
    <a href={whatsappHref(testo, url)} target="_blank" rel="noopener noreferrer" className={clsx("btn btn-secondary no-print", className)} data-testid="condividi-whatsapp" data-track="condividi-wa">
      <MessageCircle aria-hidden className="h-5 w-5" /> {label}
    </a>
  );
}
