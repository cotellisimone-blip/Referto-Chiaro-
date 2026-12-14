import type { MetadataRoute } from "next";
import { GUIDES } from "@/content/guides";
import { GLOSSARY } from "@/content/glossario";
import { AREAS } from "@/content/punto-di-partenza";
import { INTEGRATORI } from "@/content/integratori";
import { MALATTIE, malattiaHref } from "@/content/malattie";
import { AUTOVALUTAZIONI, SONNO_PAGINE } from "@/content/sonno";
import { AUTOVALUTAZIONI_STRESS, STRESS_PAGINE, stressHref } from "@/content/stress";
import { AUTOVALUTAZIONI_MOVIMENTO, MOVIMENTO_PAGINE, movimentoHref } from "@/content/movimento";
import { SCREENING_PAGINE, screeningHref } from "@/content/screening";
import { GENITORE_PAGINE, genitoreHref } from "@/content/genitore";
import { ESAMI_PAGINE, esamiHref } from "@/content/esami";
import { ALIM_PAGINE, alimHref } from "@/content/alimentazione";
import { GLOSSARY_UPDATED, PAGES_UPDATED, absoluteUrl, glossaryIndexable, guideIndexable, indexingEnabled, integratoreIndexable, malattiaIndexable, valoreIndexable } from "@/lib/seo";
import { VALORI, valoreHref } from "@/content/valori";
import { REGIONI } from "@/content/regioni";
import { CATEGORIE_MARKET } from "@/content/market";
import { SPECIALITA } from "@/domain/secondo-parere/specialita";
import { puntoDiPartenzaEnabled } from "@/lib/feature-flags";
import { DOMICILIO_PATHS, VIDEO_PATHS, domicilioEnabled, isDoctorPath, mediciEnabled, videoconsultoEnabled } from "@/lib/medici";

const pdpReviewed = () => AREAS.every((a) => a.reviewStatus === "revisionato");

/**
 * 17/11/2026 (20 interventi, punti 1 e 13): le tre sezioni per prime; fuori le pagine confluite (/referti, /servizi
 * senza medici, /servizi/prevenzione, /con-un-medico); dentro Strumenti e l'elenco degli integratori.
 */
const PUBLIC = ["/", "/prenditi-cura-di-te", "/prevenzione", "/prevenzione/esami-di-base", "/prevenzione/intestino-e-microbiota", "/prevenzione/alimentazione", "/prevenzione/screening", "/vicino-a-te", "/market", "/regala", "/lettura-referti", "/secondo-parere", "/secondo-parere/specialisti", "/secondo-parere/domande-e-risposte", "/prezzi", "/guide", "/integratori", "/glossario", "/strumenti", "/strumenti/preparati-alla-visita", "/strumenti/domande-per-il-medico", "/malattie", "/valori", "/come-scriviamo", "/recensioni", "/diari", "/diari/pressione", "/diari/glicemia", "/diari/cefalea", "/diari/sonno", "/diari/peso", "/diari/respiro", "/diari/intestino", "/diari/stress", "/diari/movimento", "/prenditi-cura-di-te/movimento", "/prenditi-cura-di-te/stress", "/la-mia-scheda", "/punto-di-partenza", "/referti/esempio", "/famiglia", "/come-funziona", "/domande-frequenti", "/inizia", "/chi-siamo", "/cura-privata-o-un-ai-gratuita", "/famiglia/segui-un-genitore", "/contatti", "/sicurezza-e-privacy", "/accessibilita", "/stato-del-progetto", "/per-le-strutture", "/servizi", "/servizi/visita-a-domicilio", "/servizi/parla-con-un-medico", "/per-i-medici", "/prevenzione/calendario", "/prevenzione/prenota-esami", "/referto-nella-tua-lingua", "/per-le-aziende", "/farmacie-amiche", "/per-i-partner"];

/**
 * Sitemap vuota finché l'indicizzazione è spenta: nessun URL viene proposto ai motori.
 * Ciclo 1: anche con l'indicizzazione accesa restano fuori i contenuti sanitari in bozza (guide cliniche, glossario,
 * Punto di Partenza finché le sue aree non sono revisionate). Vedi src/lib/seo.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled()) return [];
  const pages = new Date(PAGES_UPDATED);
  return [
    ...PUBLIC.filter((p) => p !== "/punto-di-partenza" || (puntoDiPartenzaEnabled() && pdpReviewed()))
      // Senza medici le loro pagine e l'elenco «I servizi» reindirizzano: non vanno proposti ai motori.
      .filter((p) => mediciEnabled() || (!isDoctorPath(p) && p !== "/servizi"))
      // 22/11/2026: con la visita a domicilio spenta il suo indirizzo rimanda alla pagina Medici.
      .filter((p) => domicilioEnabled() || !(DOMICILIO_PATHS as readonly string[]).includes(p))
      .filter((p) => videoconsultoEnabled() || !(VIDEO_PATHS as readonly string[]).includes(p)).map((p) => ({ url: absoluteUrl(p), lastModified: pages, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...GUIDES.filter((g) => guideIndexable(g)).map((g) => ({ url: absoluteUrl(`/guide/${g.slug}`), lastModified: new Date(g.lastUpdated), changeFrequency: "monthly" as const, priority: 0.6 })),
    // 12/12/2026: la sezione screening, con la stessa regola (fuori finché un medico non rivede il sito).
    ...SCREENING_PAGINE.filter((p) => malattiaIndexable(p)).map((p) => ({ url: absoluteUrl(screeningHref(p.slug)), lastModified: new Date(p.aggiornato), changeFrequency: "monthly" as const, priority: 0.6 })),
    // 12/12/2026: la sezione «Segui un genitore», con la stessa regola.
    ...ESAMI_PAGINE.filter((p) => malattiaIndexable(p)).map((p) => ({ url: absoluteUrl(esamiHref(p.slug)), lastModified: new Date(p.aggiornato), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...GENITORE_PAGINE.filter((p) => malattiaIndexable(p)).map((p) => ({ url: absoluteUrl(genitoreHref(p.slug)), lastModified: new Date(p.aggiornato), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...INTEGRATORI.filter((i) => integratoreIndexable(i)).map((i) => ({ url: absoluteUrl(`/integratori/${i.slug}`), lastModified: new Date(i.lastUpdated), changeFrequency: "monthly" as const, priority: 0.6 })),
    // 22/11/2026: le pagine per malattia solo quando un medico le ha rivedute.
    ...MALATTIE.filter((m) => malattiaIndexable(m)).map((m) => ({ url: absoluteUrl(malattiaHref(m.slug)), lastModified: new Date(m.aggiornato), changeFrequency: "monthly" as const, priority: 0.7 })),
    // 22/11/2026: la sezione sonno, con la stessa regola.
    ...ALIM_PAGINE.filter((p) => malattiaIndexable(p)).map((p) => ({ url: absoluteUrl(alimHref(p.slug)), lastModified: new Date(p.aggiornato), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...[...SONNO_PAGINE, ...AUTOVALUTAZIONI].filter((p) => malattiaIndexable(p)).map((p) => ({ url: absoluteUrl(`/prenditi-cura-di-te/sonno/${p.slug}`), lastModified: new Date(p.aggiornato), changeFrequency: "monthly" as const, priority: 0.6 })),
    // 11/12/2026: la sezione stress, con la stessa regola (fuori finché non è firmata).
    ...[...STRESS_PAGINE, ...AUTOVALUTAZIONI_STRESS].filter((p) => malattiaIndexable(p)).map((p) => ({ url: absoluteUrl(stressHref(p.slug)), lastModified: new Date(p.aggiornato), changeFrequency: "monthly" as const, priority: 0.6 })),
    // 12/12/2026: la sezione movimento, con la stessa regola (fuori finché un medico dello sport o un fisiatra non firma).
    ...[...MOVIMENTO_PAGINE, ...AUTOVALUTAZIONI_MOVIMENTO].filter((p) => malattiaIndexable(p)).map((p) => ({ url: absoluteUrl(movimentoHref(p.slug)), lastModified: new Date(p.aggiornato), changeFrequency: "monthly" as const, priority: 0.6 })),
    // 5/12/2026: le pagine per valore, solo dopo la revisione medica.
    ...VALORI.filter((v) => valoreIndexable(v)).map((v) => ({ url: absoluteUrl(valoreHref(v.slug)), lastModified: new Date(v.aggiornato), changeFrequency: "monthly" as const, priority: 0.7 })),
    // 5/12/2026 («60 miglioramenti»): una pagina per Regione e una «Come scegliere» per categoria del Market.
    ...REGIONI.map((r) => ({ url: absoluteUrl(`/vicino-a-te/${r.slug}`), lastModified: pages, changeFrequency: "monthly" as const, priority: 0.6 })),
    // 6/12/2026: una pagina per specialità del secondo parere (solo con i medici accesi).
    ...(mediciEnabled() ? SPECIALITA : []).map((x) => ({ url: absoluteUrl(`/secondo-parere/${x.slug}`), lastModified: pages, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...CATEGORIE_MARKET.map((c) => ({ url: absoluteUrl(`/market/${c.id}`), lastModified: pages, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...(glossaryIndexable() ? GLOSSARY : []).map((e) => ({ url: absoluteUrl(`/glossario/${e.slug}`), lastModified: new Date(GLOSSARY_UPDATED), changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}
