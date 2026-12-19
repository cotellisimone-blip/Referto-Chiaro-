import type { Metadata } from "next";
import Link from "next/link";
import { WifiOff } from "lucide-react";

/**
 * 19/12/2026 (punto 6): la pagina che l'app mostra quando non c'è rete e la pagina chiesta non è mai stata aperta.
 * Fuori dalla mappa del sito (robots: noindex).
 */
export const metadata: Metadata = { title: "Sei senza rete", robots: { index: false, follow: false } };

export default function Offline() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
      <span aria-hidden className="tile-ico">
        <WifiOff />
      </span>
      <h1 className="area-title mt-5">Sei senza rete.</h1>
      <p className="area-lead">
        Questa pagina non è ancora salvata sul telefono. Quando torna la connessione, riprova: il resto del sito ti aspetta.
      </p>
      <ul className="mt-6 space-y-3 text-[1.0625rem] text-ink-soft">
        <li>Le pagine che hai già aperto si leggono anche senza rete.</li>
        <li>
          I tuoi referti e i tuoi numeri si vedono senza rete se nelle Impostazioni hai acceso «Tieni una copia sul telefono».
        </li>
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/area-personale" className="btn btn-primary">
          Il tuo spazio
        </Link>
        <Link href="/" className="btn btn-secondary">
          La pagina iniziale
        </Link>
      </div>
    </div>
  );
}
