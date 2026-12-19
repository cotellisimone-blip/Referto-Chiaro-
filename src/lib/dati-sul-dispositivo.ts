/**
 * 27/11/2026 (fase 1, privacy): tutto ciò che il sito lascia nel browser del telefono o del computer. Un solo elenco,
 * usato dalle Impostazioni («Cancella da questo dispositivo») e citato dalla pagina sui cookie. Nessuno di questi dati
 * viene inviato al server.
 */
export const DATI_SUL_DISPOSITIVO: { key: string; cosa: string; sanitario: boolean }[] = [
  { key: "cp-sonno-autovalutazioni", cosa: "Le risposte e il risultato delle autovalutazioni del sonno", sanitario: true },
  { key: "cp-prestazioni-demo", cosa: "Le richieste al medico fatte nella prova (nome, telefono, motivo)", sanitario: true },
  { key: "cp-prestazioni-demo-medico", cosa: "Il medico scelto nella prova", sanitario: false },
  { key: "cp-search-recent", cosa: "Le ultime ricerche fatte con la lente", sanitario: false },
  { key: "rc-theme", cosa: "La luce scelta (chiara o scura)", sanitario: false },
  { key: "rc-theme-vista", cosa: "Se hai già visto il pulsante della luce", sanitario: false },
  { key: "rc-size", cosa: "La dimensione del testo («Aa»)", sanitario: false },
  // 5/12/2026 («20 punti»): «No, grazie» all'icona sul telefono.
  { key: "cp-installa-no", cosa: "Se hai detto «No, grazie» all'icona di Cura Privata sul telefono", sanitario: false },
  // 19/12/2026 (lo spazio personale come app): la copia per usarlo senza rete e le notifiche già mostrate.
  { key: "cp-copia-telefono", cosa: "Se hai acceso «Tieni una copia sul telefono» (la copia vera è nella memoria dell'app e si cancella con questa voce)", sanitario: true },
  { key: "cp-notificati", cosa: "Quali promemoria ti abbiamo già segnalato con una notifica (solo un numero, non il titolo)", sanitario: false },
];

/** Cancella dal browser tutto ciò che il sito vi ha salvato. Restituisce quante voci c'erano. */
export function cancellaDatiSulDispositivo(): number {
  let n = 0;
  try {
    for (const { key } of DATI_SUL_DISPOSITIVO) {
      if (localStorage.getItem(key) !== null) n++;
      localStorage.removeItem(key);
    }
    sessionStorage.removeItem("rc-demo-v1");
    cancellaCopiaApp();
    sessionStorage.removeItem("cp-ab-home");
  } catch {
    // Archiviazione del browser bloccata: non c'è niente da cancellare.
  }
  return n;
}

/** All'uscita dall'area personale: via le voci con dati sanitari (telefoni condivisi). Tema e testo restano. */
export function cancellaDatiSanitariSulDispositivo(): void {
  try {
    for (const { key, sanitario } of DATI_SUL_DISPOSITIVO) if (sanitario) localStorage.removeItem(key);
    cancellaCopiaApp();
  } catch {
    // Archiviazione del browser bloccata.
  }
}

/**
 * 19/12/2026: la copia dei dati dell'area tenuta dall'app per l'uso senza rete (public/sw.js) si cancella insieme al
 * resto: un messaggio al service worker (che toglie anche le pagine dell'area) e la cancellazione diretta della copia.
 */
function cancellaCopiaApp(): void {
  try {
    navigator.serviceWorker?.controller?.postMessage({ tipo: "cancella" });
    if (typeof caches !== "undefined") void caches.delete("cp-dati");
  } catch {
    // Nessun service worker: non c'è nessuna copia.
  }
}
