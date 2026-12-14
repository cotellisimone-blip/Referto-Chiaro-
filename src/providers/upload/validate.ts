import { inflateSync } from "node:zlib";

/**
 * Validazione dei file caricati, PRIMA di qualsiasi salvataggio o lettura.
 * - Solo PDF, JPEG, PNG, WEBP, riconosciuti dalla FIRMA dei byte (il tipo dichiarato dal browser non basta).
 * - Dimensione massima 4 MB (limite del corpo delle richieste su Vercel: 4,5 MB).
 * - PDF con JavaScript, azioni automatiche o file incorporati vengono rifiutati, anche se nascosti in nomi codificati
 *   o in flussi compressi (6/12/2026); immagini con codice attivo nascosto pure.
 * - Poi, prima del salvataggio, il controllo antivirus (`antivirus.ts`).
 */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export type AllowedMime = "application/pdf" | "image/jpeg" | "image/png" | "image/webp";

export type UploadCheck = { ok: true; mimeType: AllowedMime } | { ok: false; code: "empty" | "too-large" | "unsupported-type" | "unsafe-pdf"; message: string };

export function sniffMime(b: Uint8Array): AllowedMime | null {
  const starts = (sig: number[], at = 0) => sig.every((v, i) => b[at + i] === v);
  if (starts([0x25, 0x50, 0x44, 0x46, 0x2d])) return "application/pdf"; // %PDF-
  if (starts([0xff, 0xd8, 0xff])) return "image/jpeg";
  if (starts([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (starts([0x52, 0x49, 0x46, 0x46]) && starts([0x57, 0x45, 0x42, 0x50], 8)) return "image/webp"; // RIFF....WEBP
  return null;
}

const UNSAFE_PDF = [/\/JavaScript\b/, /\/JS\s*[(<]/, /\/Launch\b/, /\/EmbeddedFile\b/, /\/OpenAction\b[^>]*\/JS/, /\/RichMedia\b/, /\/XFA\b/, /\/SubmitForm\b/, /\/ImportData\b/, /\/GoToE\b/];

/**
 * 6/12/2026 (sicurezza dei dati): i nomi PDF si possono scrivere con codici esadecimali («/J#61vaScript» è
 * «/JavaScript») per sfuggire ai controlli. Li riportiamo in chiaro prima di cercarli.
 */
export function decodePdfNames(latin: string): string {
  return latin.replace(/\/([A-Za-z0-9#]*#[0-9A-Fa-f]{2}[A-Za-z0-9#]*)/g, (m) => m.replace(/#([0-9A-Fa-f]{2})/g, (_, h: string) => String.fromCharCode(parseInt(h, 16))));
}

/**
 * Il contenuto compresso dei PDF (flussi FlateDecode, compresi i «flussi di oggetti» dove si può nascondere uno
 * script): lo decomprimiamo, con un limite totale, e lo controlliamo come il resto.
 */
function inflatedStreams(bytes: Uint8Array, latin: string, budget = 24 * 1024 * 1024): string[] {
  const out: string[] = [];
  const re = /stream\r?\n/g;
  let m: RegExpExecArray | null;
  let used = 0;
  let count = 0;
  while ((m = re.exec(latin)) && count < 400 && used < budget) {
    const start = m.index + m[0].length;
    const end = latin.indexOf("endstream", start);
    if (end < 0) break;
    count++;
    const head = latin.slice(Math.max(0, m.index - 400), m.index);
    if (!/\/FlateDecode/.test(head)) continue;
    try {
      const buf = inflateSync(Buffer.from(bytes.subarray(start, end)), { maxOutputLength: Math.min(8 * 1024 * 1024, budget - used) });
      used += buf.length;
      out.push(buf.toString("latin1"));
    } catch {
      // Flusso troncato o non decomprimibile: non è un rifiuto da solo (capita nei PDF dei laboratori).
    }
    re.lastIndex = end;
  }
  return out;
}

/** Testo attivo nascosto in un'immagine (file «poliglotta»: un'immagine che è anche una pagina web o uno script). */
const UNSAFE_IN_IMAGE = /<script|<\?php|<html|<svg[\s>]|javascript:/i;

export function pdfIsUnsafe(bytes: Uint8Array): boolean {
  const latin = Buffer.from(bytes).toString("latin1");
  const hit = (t: string) => UNSAFE_PDF.some((re) => re.test(decodePdfNames(t)));
  return hit(latin) || inflatedStreams(bytes, latin).some(hit);
}

export function checkUpload(bytes: Uint8Array): UploadCheck {
  if (bytes.length === 0) return { ok: false, code: "empty", message: "Il file è vuoto." };
  if (bytes.length > MAX_UPLOAD_BYTES) return { ok: false, code: "too-large", message: "Il file supera i 4 MB. Prova con una foto meno pesante o un PDF più piccolo." };
  const mime = sniffMime(bytes);
  if (!mime) return { ok: false, code: "unsupported-type", message: "Formato non supportato: carica un PDF oppure una foto (JPG, PNG o WEBP)." };
  if (mime === "application/pdf") {
    if (pdfIsUnsafe(bytes)) return { ok: false, code: "unsafe-pdf", message: "Questo PDF contiene elementi attivi (script o allegati) e non può essere accettato." };
  } else if (UNSAFE_IN_IMAGE.test(Buffer.from(bytes).toString("latin1"))) {
    return { ok: false, code: "unsafe-pdf", message: "Questa immagine contiene codice nascosto e non può essere accettata. Prova con una nuova foto." };
  }
  return { ok: true, mimeType: mime };
}

/** Nome mostrato all'utente: niente percorsi, niente caratteri di controllo, lunghezza limitata. */
export function safeTitle(fileName: string): string {
  const base = fileName.split(/[\\/]/).pop() ?? "";
  const clean = base.replace(/\.[a-z0-9]{1,5}$/i, "").replace(/[\u0000-\u001f<>"]/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
  return clean || "Referto caricato";
}
