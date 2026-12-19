"use client";

/**
 * Cura Privata come app (19/12/2026, punto 6): registrazione del service worker (public/sw.js), copia dei dati sul
 * telefono (solo se la persona la accende) e notifiche dei promemoria. Tutto qui, perché Impostazioni, uscita e
 * «La salute in una pagina» usano le stesse funzioni.
 */
export const COPIA_KEY = "cp-copia-telefono";
export const NOTIFICATI_KEY = "cp-notificati";

export function swSupportato(): boolean {
  return typeof navigator !== "undefined" && "serviceWorker" in navigator && typeof window !== "undefined" && window.isSecureContext;
}

export async function registraSw(): Promise<ServiceWorkerRegistration | null> {
  if (!swSupportato()) return null;
  try {
    return await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  } catch {
    return null;
  }
}

async function manda(msg: unknown) {
  if (!swSupportato()) return;
  const reg = await navigator.serviceWorker.getRegistration();
  (reg?.active ?? navigator.serviceWorker.controller)?.postMessage(msg);
}

export function copiaAccesa(): boolean {
  try {
    return localStorage.getItem(COPIA_KEY) === "1";
  } catch {
    return false;
  }
}

export async function impostaCopia(accesa: boolean): Promise<void> {
  try {
    if (accesa) localStorage.setItem(COPIA_KEY, "1");
    else localStorage.removeItem(COPIA_KEY);
  } catch {
    // archiviazione bloccata: la copia resta spenta
  }
  // La voce si scrive anche da qui, prima del messaggio: il service worker la legge alla prossima richiesta,
  // senza dipendere da quando gli arriva il messaggio.
  try {
    if (typeof caches !== "undefined") await (await caches.open("cp-impostazioni")).put("/__copia", new Response(accesa ? "1" : "0"));
  } catch {
    // archiviazione bloccata: resta il messaggio
  }
  await manda({ tipo: "copia", accesa });
  if (!accesa) {
    try {
      if (typeof caches !== "undefined") await caches.delete("cp-dati");
    } catch {
      // niente da fare
    }
  }
}

/** All'uscita e con «Cancella da questo dispositivo»: via la copia dei dati e delle pagine dell'area. */
export async function cancellaCopiaTelefono(): Promise<void> {
  try {
    localStorage.removeItem(COPIA_KEY);
    localStorage.removeItem(NOTIFICATI_KEY);
  } catch {
    // niente da fare
  }
  await manda({ tipo: "copia", accesa: false });
  try {
    if (typeof caches !== "undefined") {
      await caches.delete("cp-dati");
    }
  } catch {
    // niente da fare
  }
}

export function notificheSupportate(): boolean {
  return swSupportato() && typeof Notification !== "undefined";
}

function b64ToBytes(b64: string): Uint8Array<ArrayBuffer> {
  const pad = "=".repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

/**
 * Chiede il permesso e, se il server ha le chiavi, registra il telefono per le notifiche anche ad app chiusa.
 * Restituisce «server» (anche ad app chiusa), «locale» (quando apri l'app) o il motivo del no.
 */
export async function accendiNotifiche(): Promise<"server" | "locale" | "negato" | "non-supportato"> {
  if (!notificheSupportate()) return "non-supportato";
  const p = await Notification.requestPermission();
  if (p !== "granted") return "negato";
  const reg = (await navigator.serviceWorker.getRegistration()) ?? (await registraSw());
  const key = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  if (!reg || !key || !("pushManager" in reg)) return "locale";
  try {
    const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(key) });
    const res = await fetch("/api/v1/area/notifiche", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(sub.toJSON()), credentials: "same-origin" });
    return res.ok ? "server" : "locale";
  } catch {
    return "locale";
  }
}

export async function spegniNotifiche(): Promise<void> {
  if (!swSupportato()) return;
  const reg = await navigator.serviceWorker.getRegistration();
  const sub = await reg?.pushManager?.getSubscription();
  if (sub) {
    await fetch(`/api/v1/area/notifiche?endpoint=${encodeURIComponent(sub.endpoint)}`, { method: "DELETE", credentials: "same-origin" }).catch(() => undefined);
    await sub.unsubscribe().catch(() => false);
  }
}

/**
 * Notifiche «locali»: quando la persona apre l'app, per i promemoria entro tre giorni non ancora avvisati.
 * Funzionano anche senza chiavi sul server. Testo senza dati sanitari, come quello del server.
 */
export async function avvisaPromemoriaVicini(prossimi: { id: string; dueDate: string }[], today: string): Promise<number> {
  if (!notificheSupportate() || Notification.permission !== "granted") return 0;
  const reg = await navigator.serviceWorker.getRegistration();
  if (!reg) return 0;
  let gia: string[] = [];
  try {
    gia = JSON.parse(localStorage.getItem(NOTIFICATI_KEY) ?? "[]");
  } catch {
    gia = [];
  }
  let n = 0;
  for (const p of prossimi) {
    const giorni = Math.round((Date.parse(`${p.dueDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 864e5);
    if (giorni < 0 || giorni > 3 || gia.includes(p.id)) continue;
    const quando = giorni === 0 ? "oggi" : giorni === 1 ? "domani" : `tra ${giorni} giorni`;
    await reg.showNotification("Cura Privata", { body: `Hai un promemoria per ${quando}. Tocca per vederlo.`, icon: "/brand/icon-192.png", tag: `promemoria-${p.id}`, data: { url: "/area-personale/promemoria" } });
    gia.push(p.id);
    n++;
  }
  try {
    localStorage.setItem(NOTIFICATI_KEY, JSON.stringify(gia.slice(-50)));
  } catch {
    // niente da fare
  }
  return n;
}
