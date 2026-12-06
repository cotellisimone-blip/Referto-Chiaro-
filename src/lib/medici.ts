/**
 * «Cura Privata senza medici, per ora» (13/11/2026, decisione del titolare).
 *
 * UN SOLO interruttore: ENABLE_MEDICI="true" accende di nuovo visita a domicilio, videoconsulto, secondo parere,
 * portale medico, prova a tre ruoli e tutto ciò che li presenta (menu, home, prezzi, area personale, ricerca, mappa del
 * sito). Spento (il valore di base) il codice resta tutto, testato, e al pubblico compare soltanto il blocco discreto
 * «Presto anche con un medico» con la lista d'attesa: nessun prezzo, niente da comprare.
 *
 * Il valore viene letto alla build (le pagine sono statiche) e fissato lì da next.config.ts, che lo copia in
 * NEXT_PUBLIC_ENABLE_MEDICI per pagine, server e browser: così pagine e server non possono trovarsi in due stati diversi.
 * Fuori da Next (prove unitarie, script) vale ENABLE_MEDICI. Vale per tutti i profili, vetrina compresa: riacceso, la
 * vetrina torna a presentare i servizi con un medico come prima (pagine con la lista d'attesa, prova nell'account demo).
 *
 * Spento non è solo nascosto: src/proxy.ts risponde 404 agli endpoint dei servizi con un medico (DOCTOR_API) e
 * l'account dimostrativo del medico non si apre. Accesi, gli endpoint restano protetti anche dai loro interruttori
 * (medicalSecondOpinion, medicalVideoConsult).
 */
export function mediciEnabled(): boolean {
  const built = process.env.NEXT_PUBLIC_ENABLE_MEDICI;
  if (built === "true" || built === "false") return built === "true";
  return process.env.ENABLE_MEDICI === "true";
}

/**
 * 19/11/2026: i medici sono accesi (Sara, Elena e Riccardo, medici di medicina generale a Brescia: decisione di Simone),
 * ma il secondo parere chiede uno specialista e uno specialista non c'è ancora. Il secondo parere ha quindi un suo
 * interruttore: ENABLE_SECONDO_PARERE="true" lo accende; spento (il valore di base) la sua pagina dice «In arrivo» e
 * raccoglie le email, e la richiesta porta lì. Vale solo con i medici accesi. Come ENABLE_MEDICI, è fissato alla build.
 */
export function secondoParereEnabled(): boolean {
  if (!mediciEnabled()) return false;
  const built = process.env.NEXT_PUBLIC_ENABLE_SECONDO_PARERE;
  if (built === "true" || built === "false") return built === "true";
  return process.env.ENABLE_SECONDO_PARERE === "true";
}

/**
 * 22/11/2026 (Simone): la visita a domicilio esce dal sito per ora («complica troppo ed espone a dei rischi»). Il codice
 * resta tutto, spento: ENABLE_DOMICILIO="true" (con i medici accesi) la riaccende. Spenta, i suoi indirizzi portano alla
 * pagina Medici e nessun menu, prezzo o scelta la propone. Come gli altri, è fissato alla build.
 */
export function domicilioEnabled(): boolean {
  if (!mediciEnabled()) return false;
  const built = process.env.NEXT_PUBLIC_ENABLE_DOMICILIO;
  if (built === "true" || built === "false") return built === "true";
  return process.env.ENABLE_DOMICILIO === "true";
}

/**
 * 3/12/2026 (Simone: «senza medico in video, faremo solo seconda opinione per mail»): il videoconsulto con il medico
 * generalista esce dal lancio. Il codice resta tutto, spento: ENABLE_VIDEOCONSULTO="true" (con i medici accesi) lo
 * riaccende. Spento, i suoi indirizzi portano al secondo parere e nessun menu, prezzo o scelta lo propone.
 * Come gli altri, è fissato alla build.
 */
export function videoconsultoEnabled(): boolean {
  if (!mediciEnabled()) return false;
  const built = process.env.NEXT_PUBLIC_ENABLE_VIDEOCONSULTO;
  if (built === "true" || built === "false") return built === "true";
  return process.env.ENABLE_VIDEOCONSULTO === "true";
}

/** Indirizzi del videoconsulto: con il suo interruttore spento portano al secondo parere. */
export const VIDEO_PATHS = ["/servizi/parla-con-un-medico", "/richiedi/videoconsulto", "/prova/paziente/videoconsulto", "/area-personale/appuntamenti"] as const;

/** Un servizio con un medico è proposto? (domicilio, video e parere hanno ciascuno il suo interruttore.) */
export function prestazioneProposta(kind: "domicilio" | "video" | "parere"): boolean {
  return kind === "domicilio" ? domicilioEnabled() : kind === "video" ? videoconsultoEnabled() : secondoParereEnabled();
}

/** Indirizzi della visita a domicilio: con il suo interruttore spento portano alla pagina Medici. */
export const DOMICILIO_PATHS = ["/servizi/visita-a-domicilio", "/richiedi/domicilio", "/prova/paziente/domicilio"] as const;

/** Indirizzi del secondo parere che esistono solo con il suo interruttore acceso (spento portano alla sua pagina). */
// 27/11/2026 (fase 1): anche la richiesta dall'area personale, che prima si poteva pagare con il parere «In arrivo».
export const PARERE_PATHS = ["/secondo-parere/richiedi", "/area-personale/secondo-parere"] as const;
export const PARERE_HREF = "/secondo-parere";

/** Indirizzi che esistono solo con i medici accesi: spenti, portano alla sezione Medici («In arrivo», lista d'attesa). */
export const DOCTOR_PATHS = [
  "/servizi/visita-a-domicilio",
  "/servizi/parla-con-un-medico",
  "/servizi/secondo-parere",
  "/richiedi",
  "/richieste",
  "/prova",
  "/medico",
  "/per-i-medici",
  "/area-personale/appuntamenti",
  "/area-personale/secondo-parere",
  // 6/12/2026: le pagine del secondo parere oltre alla sua presentazione (che spenta dice «In arrivo»).
  "/secondo-parere/richiedi",
  "/secondo-parere/prova",
  "/secondo-parere/specialisti",
  "/secondo-parere/domande-e-risposte",
  "/secondo-parere/cardiologia",
  "/secondo-parere/endocrinologia",
  "/secondo-parere/oncologia",
  "/secondo-parere/ortopedia",
  "/secondo-parere/gastroenterologia",
] as const;

/**
 * Endpoint che esistono solo con i medici accesi: spenti, il proxy risponde 404 prima di arrivare alla rotta.
 * L'amministrazione (elenco dei medici, casi) resta raggiungibile: serve a preparare i medici prima di riaccendere.
 */
export const DOCTOR_API = ["/api/v1/medico", "/api/v1/area/appuntamenti", "/api/v1/area/casi", "/api/v1/area/medici", "/api/v1/public/medici"] as const;

export function isDoctorApi(pathname: string): boolean {
  return DOCTOR_API.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function isDoctorPath(href: string): boolean {
  const path = href.split(/[?#]/)[0];
  return DOCTOR_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
}

/** Filtra una lista di voci con `href`, togliendo quelle dei servizi con un medico quando sono spenti. */
export function withoutDoctors<T extends { href: string }>(items: readonly T[]): T[] {
  return mediciEnabled() ? [...items] : items.filter((i) => !isDoctorPath(i.href));
}

/**
 * 17/11/2026 (20 interventi, punto 1): la vecchia pagina «Presto anche con un medico» è confluita nella sezione Medici,
 * che spenta mostra «In arrivo» e la lista d'attesa. /con-un-medico reindirizza lì (next.config.ts).
 */
export const CON_UN_MEDICO_HREF = "/secondo-parere";
