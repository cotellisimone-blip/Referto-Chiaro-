/*
 * Cura Privata come app (19/12/2026, punto 6). Service worker volutamente piccolo, senza librerie.
 *
 * Che cosa tiene sul telefono:
 * - i file del sito (_next/static, caratteri, icone): non cambiano mai a parità di nome;
 * - le pagine già aperte (solo l'HTML, che non contiene dati personali: l'area personale li chiede dopo, all'API);
 * - la pagina «Sei senza rete».
 * - I DATI dell'area personale (referti, numeri, promemoria, diari) SOLO se la persona ha acceso «Tieni una copia
 *   sul telefono» nelle Impostazioni. Spenta la voce, o all'uscita dall'area, la copia si cancella.
 * Non tiene mai: pagamenti, accesso, file originali dei referti, PDF.
 *
 * Notifiche: dice solo che c'è un promemoria e quando, mai che cosa (si vede anche a telefono bloccato).
 */
const VERSIONE = "cp-2026-12-19";
const STATICI = `${VERSIONE}-statici`;
const PAGINE = `${VERSIONE}-pagine`;
const DATI = "cp-dati"; // non cambia con la versione: si cancella solo su richiesta o all'uscita
const IMPOSTAZIONI = "cp-impostazioni";
const OFFLINE = "/offline";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGINE)
      .then((c) => c.addAll([OFFLINE, "/brand/icon-192.png"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("cp-2") && !k.startsWith(VERSIONE)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function copiaAccesa() {
  const c = await caches.open(IMPOSTAZIONI);
  const r = await c.match("/__copia");
  return r ? (await r.text()) === "1" : false;
}

/** Dati dell'area che si possono tenere in copia: solo letture, mai file né pagamenti né accesso. */
function datiCopiabili(url) {
  if (!url.pathname.startsWith("/api/v1/area/")) return false;
  return !/\/(originale|pdf|export|orders|acquisti|regali|delete-account|consents|notifiche)\b/.test(url.pathname);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 1. File del sito: prima la copia, poi la rete (i nomi cambiano a ogni versione).
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/fonts/") || url.pathname.startsWith("/brand/")) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(STATICI).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
    return;
  }

  // 2. Dati dell'area personale: dalla rete; la copia solo se la persona l'ha chiesta.
  if (url.pathname.startsWith("/api/")) {
    if (!datiCopiabili(url)) return;
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req);
          if (res.ok && (await copiaAccesa())) {
            const copy = res.clone();
            const c = await caches.open(DATI);
            await c.put(req, copy);
            // Se intanto la persona ha spento la voce, questa risposta arrivata in ritardo non deve far rinascere la copia.
            if (!(await copiaAccesa())) await caches.delete(DATI);
          }
          if (res.status === 401) await cancellaCopia();
          return res;
        } catch {
          const hit = (await caches.has(DATI)) ? await (await caches.open(DATI)).match(req) : undefined;
          if (hit) {
            const h = new Headers(hit.headers);
            h.set("x-cp-copia", hit.headers.get("date") || "1");
            return new Response(hit.body, { status: 200, headers: h });
          }
          return new Response(JSON.stringify({ error: "offline", message: "Sei senza rete. Quando torna la connessione, riprova." }), {
            status: 503,
            headers: { "content-type": "application/json", "x-cp-offline": "1" },
          });
        }
      })(),
    );
    return;
  }

  // 3. Pagine: dalla rete; senza rete, l'ultima copia della pagina o «Sei senza rete».
  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req);
          // Le pagine dell'area contengono il nome e l'email di chi è entrato: si tengono solo con la copia accesa.
          const area = url.pathname.startsWith("/area-personale");
          if (res.ok && res.headers.get("content-type")?.includes("text/html") && !url.pathname.startsWith("/accedi") && !url.search.includes("token") && (!area || (await copiaAccesa()))) {
            const copy = res.clone();
            event.waitUntil(caches.open(PAGINE).then((c) => c.put(url.pathname, copy)));
          }
          return res;
        } catch {
          const c = await caches.open(PAGINE);
          return (await c.match(url.pathname)) || (await c.match(OFFLINE)) || Response.error();
        }
      })(),
    );
  }
});

/** Via i dati dell'area e le sue pagine (che portano nome ed email). */
async function cancellaCopia() {
  await caches.delete(DATI);
  const c = await caches.open(PAGINE);
  for (const k of await c.keys()) if (new URL(k.url).pathname.startsWith("/area-personale")) await c.delete(k);
}

self.addEventListener("message", (event) => {
  const m = event.data || {};
  if (m.tipo === "copia") {
    event.waitUntil(
      caches
        .open(IMPOSTAZIONI)
        .then((c) => c.put("/__copia", new Response(m.accesa ? "1" : "0")))
        .then(() => (m.accesa ? null : cancellaCopia())),
    );
  } else if (m.tipo === "cancella") {
    event.waitUntil(cancellaCopia());
  }
});

self.addEventListener("push", (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch {
    d = {};
  }
  event.waitUntil(
    self.registration.showNotification(d.title || "Cura Privata", {
      body: d.body || "Hai un promemoria. Tocca per vederlo.",
      icon: "/brand/icon-192.png",
      badge: "/brand/icon-192.png",
      tag: d.tag || "cp-promemoria",
      data: { url: d.url || "/area-personale/promemoria" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/area-personale/promemoria";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const w of list) {
        if (new URL(w.url).origin === self.location.origin && "focus" in w) {
          w.navigate(url);
          return w.focus();
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});
