import "server-only";
import { connect } from "node:net";
import { readFlags } from "@/lib/feature-flags";

/**
 * Controllo antivirus dei file caricati (6/12/2026, «prossimi miglioramenti», sicurezza dei dati).
 *
 * Usa ClamAV (clamd) con il protocollo INSTREAM su TCP: CLAMAV_HOST e CLAMAV_PORT (3310 di base). Su Vercel clamd non
 * gira: serve un piccolo server a parte (per esempio un container ClamAV in un servizio europeo), raggiungibile solo
 * dal sito. Fail-closed: se il servizio non risponde, il file NON viene accettato.
 *
 * Senza CLAMAV_HOST: in demo e nelle prove non si controlla (nessun file vero entra); con i caricamenti veri accesi
 * fuori dalla demo il caricamento viene rifiutato, a meno di ANTIVIRUS_RICHIESTO="false" scelto apposta.
 */
type Env = Record<string, string | undefined>;

export type ScanResult = { ok: true; scanned: boolean } | { ok: false; reason: "infected" | "unavailable" | "not-configured"; detail?: string };

export function antivirusRequired(env: Env = process.env): boolean {
  const f = readFlags(env);
  return f.realUploads && !f.demoMode && env.ANTIVIRUS_RICHIESTO !== "false";
}

/** Invia i byte a clamd e legge la risposta («stream: OK» oppure «stream: <nome> FOUND»). */
export function clamdScan(bytes: Uint8Array, host: string, port: number, timeoutMs = 15_000): Promise<{ clean: boolean; reply: string }> {
  return new Promise((resolve, reject) => {
    const sock = connect({ host, port });
    let reply = "";
    const timer = setTimeout(() => {
      sock.destroy();
      reject(new Error("timeout"));
    }, timeoutMs);
    sock.on("error", (e) => {
      clearTimeout(timer);
      reject(e);
    });
    sock.on("data", (d) => (reply += d.toString("utf8")));
    sock.on("end", () => {
      clearTimeout(timer);
      const r = reply.replace(/\0/g, "").trim();
      if (/OK$/.test(r)) resolve({ clean: true, reply: r });
      else if (/FOUND$/.test(r)) resolve({ clean: false, reply: r });
      else reject(new Error(`risposta inattesa: ${r.slice(0, 80)}`));
    });
    sock.on("connect", () => {
      sock.write("zINSTREAM\0");
      const CHUNK = 64 * 1024;
      for (let i = 0; i < bytes.length; i += CHUNK) {
        const part = bytes.subarray(i, Math.min(bytes.length, i + CHUNK));
        const len = Buffer.alloc(4);
        len.writeUInt32BE(part.length, 0);
        sock.write(len);
        sock.write(part);
      }
      sock.end(Buffer.alloc(4)); // lunghezza zero: fine del flusso
    });
  });
}

export async function scanUpload(bytes: Uint8Array, env: Env = process.env): Promise<ScanResult> {
  const host = env.CLAMAV_HOST?.trim();
  if (!host) return antivirusRequired(env) ? { ok: false, reason: "not-configured" } : { ok: true, scanned: false };
  const port = Number(env.CLAMAV_PORT) || 3310;
  try {
    const r = await clamdScan(bytes, host, port);
    return r.clean ? { ok: true, scanned: true } : { ok: false, reason: "infected", detail: r.reply.replace(/^stream:\s*/, "").replace(/\s*FOUND$/, "") };
  } catch (e) {
    return { ok: false, reason: "unavailable", detail: e instanceof Error ? e.message : String(e) };
  }
}
