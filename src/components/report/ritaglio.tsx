"use client";
import { useState } from "react";

/**
 * Ritaglio della riga nella foto del referto (19/12/2026): nella conferma, accanto a ogni valore letto, la striscia
 * della foto dove quel valore è scritto. Così chi conferma confronta il numero letto con il proprio foglio senza
 * cercarlo: è il controllo che rende sicura la lettura automatica.
 * Le posizioni (0 = alto, 1 = basso) vengono dalla trascrizione della foto; per gli esempi dal disegno del facsimile.
 */
export interface FotoDelReferto {
  src: string;
  /** Altezza / larghezza dell'immagine; se manca si legge quando l'immagine è caricata. */
  aspect?: number;
  /** Posizione di ogni riga, per numero di riga. */
  righe: Record<number, { top: number; bottom: number }>;
  esempio: boolean;
}

const MARGINE = 0.012;

export function RitaglioRiga({ foto, riga, nome }: { foto: FotoDelReferto; riga: number; nome: string }) {
  const [aspect, setAspect] = useState<number | null>(foto.aspect ?? null);
  const [rotta, setRotta] = useState(false);
  const pos = foto.righe[riga];
  if (!pos || rotta) return null;
  const start = Math.max(0, pos.top - MARGINE);
  const end = Math.min(1, pos.bottom + MARGINE);
  const a = aspect ?? 1.3;
  return (
    <figure className="ritaglio" data-testid="ritaglio-riga" hidden={aspect == null} aria-hidden={aspect == null}>
      <figcaption>{foto.esempio ? "Sul referto di esempio è scritto così" : "Sulla tua foto è scritto così"}: è lo stesso numero?</figcaption>
      {/* La striscia è ingrandita (almeno 30rem di larghezza) e scorre di lato dentro il riquadro: su telefono il testo resta leggibile. */}
      <div className="ritaglio-box" tabIndex={0} role="region" aria-label={`Ritaglio della riga di ${nome}, scorrevole`}>
        <div className="ritaglio-in" style={{ aspectRatio: `1 / ${(a * (end - start)).toFixed(4)}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- immagine privata, servita dall'API dell'area personale */}
        <img
          src={foto.src}
          alt={`Riga del referto con ${nome}`}
          decoding="async"
          draggable={false}
          style={{ marginTop: `${(-a * start * 100).toFixed(3)}%` }}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (!foto.aspect && img.naturalWidth) setAspect(img.naturalHeight / img.naturalWidth);
          }}
          onError={() => setRotta(true)}
        />
        </div>
      </div>
    </figure>
  );
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Per i referti di esempio non c'è una foto: ne disegniamo una dal testo del facsimile, con le righe dove il disegno
 * le mette, così il ritaglio si vede anche nella prova.
 */
export function fotoDiEsempio(doc: { sourceLines: { page: number; line: number; text: string }[] }): FotoDelReferto {
  const righe = doc.sourceLines.filter((l) => l.page === 1);
  const PAD = 50;
  // Larga quanto la riga più lunga: il testo del disegno resta il più grande possibile.
  const W = Math.round(PAD * 2 + Math.max(40, ...righe.map((l) => l.text.length)) * 25 * 0.6);
  const LH = 58;
  const H = PAD * 2 + righe.length * LH;
  const pos: FotoDelReferto["righe"] = {};
  const testo = righe
    .map((l, i) => {
      const y = PAD + i * LH;
      pos[l.line] = { top: y / H, bottom: (y + LH) / H };
      const bold = i < 1 ? ' font-weight="700"' : "";
      return `<text x="${PAD}" y="${y + 40}"${bold} xml:space="preserve">${esc(l.text)}</text>`;
    })
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fbf8f1"/><rect x="${PAD - 24}" y="${PAD + 2 * LH - 6}" width="${W - 2 * PAD + 48}" height="2" fill="#d9d2c3"/><g font-family="'Courier New', ui-monospace, monospace" font-size="25" fill="#2b2a26">${testo}</g></svg>`;
  return { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, aspect: H / W, righe: pos, esempio: true };
}

/** Foto caricata e letta con la trascrizione: le righe hanno la posizione nella foto. */
export function fotoCaricata(documentId: string, sourceLines: { page: number; line: number; top?: number; bottom?: number }[]): FotoDelReferto | null {
  const righe: FotoDelReferto["righe"] = {};
  for (const l of sourceLines) if (l.page === 1 && l.top != null && l.bottom != null) righe[l.line] = { top: l.top, bottom: l.bottom };
  if (!Object.keys(righe).length) return null;
  return { src: `/api/v1/area/documents/${documentId}/originale`, righe, esempio: false };
}
