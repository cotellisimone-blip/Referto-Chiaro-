/**
 * Beta chiusa (6/12/2026, «prossimi miglioramenti», punto 1): il sito online ma visibile solo a chi ha un codice.
 *
 * - BETA_CHIUSA="true" accende il cancello (src/proxy.ts): senza il cookie giusto ogni pagina porta a /beta.
 * - BETA_CODICI: elenco separato da virgole, ogni voce «CODICE» oppure «CODICE:Nome» (il nome compare nelle segnalazioni).
 * - BETA_SEGRETO: chiave per firmare il cookie (almeno 16 caratteri). Senza, il cancello resta chiuso per tutti.
 * - BETA_SEGNALAZIONI="true" mostra il pulsante «Segnala» anche senza cancello (per esempio nell'anteprima).
 * In beta tutte le risposte hanno X-Robots-Tag: noindex.
 *
 * Usa solo Web Crypto: gira anche nel proxy.
 */
type Env = Record<string, string | undefined>;

export const BETA_COOKIE = "cp_beta";

export function betaChiusa(env: Env = process.env): boolean {
  return env.BETA_CHIUSA === "true";
}

export function betaSegnalazioni(env: Env = process.env): boolean {
  return betaChiusa(env) || env.BETA_SEGNALAZIONI === "true";
}

export function betaCodici(env: Env = process.env): Map<string, string> {
  const m = new Map<string, string>();
  for (const raw of (env.BETA_CODICI ?? "").split(",")) {
    const [code, ...name] = raw.trim().split(":");
    const c = code?.trim().toUpperCase();
    if (c && /^[A-Z0-9-]{4,40}$/.test(c)) m.set(c, name.join(":").trim().slice(0, 60) || c);
  }
  return m;
}

const enc = new TextEncoder();

async function hmac(secret: string, msg: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(msg)));
  return Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
}

function secret(env: Env): string | null {
  const s = env.BETA_SEGRETO?.trim();
  return s && s.length >= 16 ? s : null;
}

/** Valore del cookie per un codice valido, oppure null. */
export async function betaCookieFor(code: string, env: Env = process.env): Promise<string | null> {
  const c = code.trim().toUpperCase();
  const s = secret(env);
  if (!s || !betaCodici(env).has(c)) return null;
  return `${c}.${await hmac(s, `beta:${c}`)}`;
}

/** Il codice del tester se il cookie è valido (firma giusta e codice ancora nell'elenco), altrimenti null. */
export async function betaTester(cookie: string | undefined | null, env: Env = process.env): Promise<{ code: string; name: string } | null> {
  if (!cookie) return null;
  const dot = cookie.lastIndexOf(".");
  if (dot < 4) return null;
  const code = cookie.slice(0, dot);
  const expected = await betaCookieFor(code, env);
  if (!expected || expected.length !== cookie.length) return null;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ cookie.charCodeAt(i);
  return diff === 0 ? { code, name: betaCodici(env).get(code) ?? code } : null;
}

/** Percorsi sempre aperti anche con il cancello: la pagina del codice, le sue API, il cron, i webhook e i file. */
export function betaLibero(pathname: string): boolean {
  return (
    pathname === "/beta" ||
    pathname.startsWith("/api/v1/public/beta") ||
    pathname.startsWith("/api/cron/") ||
    pathname.startsWith("/api/webhooks/") ||
    pathname.startsWith("/_next/") ||
    pathname === "/robots.txt" ||
    pathname === "/favicon.ico" ||
    pathname === "/manifest.webmanifest" ||
    /\.(?:png|jpe?g|webp|svg|ico|woff2?|css|js|txt|xml|webmanifest)$/.test(pathname)
  );
}

/** I tipi di segnalazione, con le parole che vede il tester. */
export const SEGNALAZIONE_TIPI = [
  { id: "bloccato", label: "Mi sono bloccato" },
  { id: "non-capisco", label: "Non capisco" },
  { id: "errore", label: "Qualcosa non funziona" },
  { id: "idea", label: "Un'idea" },
  { id: "mi-piace", label: "Mi piace" },
] as const;
export type SegnalazioneTipo = (typeof SEGNALAZIONE_TIPI)[number]["id"];
