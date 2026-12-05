import { GUIDES } from "@/content/guides";
import { VALORI, valoreHref } from "@/content/valori";
import { absoluteUrl, guideIndexable, indexingEnabled, valoreIndexable } from "@/lib/seo";

/**
 * 5/12/2026 (punto 4 dei «20 punti»): /llms.txt, l'indice in testo semplice che gli assistenti AI (ChatGPT, Claude,
 * Perplexity) leggono per capire un sito. Elenca solo le pagine che sono già negli indici dei motori: con
 * l'indicizzazione spenta dice soltanto che cos'è il sito.
 */
export const dynamic = "force-static";

export function GET() {
  const righe = [
    "# Cura Privata",
    "",
    "> Referti di laboratorio spiegati in parole semplici, in italiano, per prepararsi a parlarne con il proprio medico. Informazioni generali: nessuna diagnosi, terapia o consiglio su misura. Urgenze: 112.",
    "",
  ];
  if (indexingEnabled()) {
    const valori = VALORI.filter((v) => valoreIndexable(v));
    const guide = GUIDES.filter((g) => guideIndexable(g));
    righe.push("## Servizio", "", `- [Il referto spiegato](${absoluteUrl("/lettura-referti")}): carichi il referto, controlli i valori letti, ricevi la spiegazione.`, `- [Come scriviamo e chi rivede](${absoluteUrl("/come-scriviamo")})`, "");
    if (valori.length) righe.push("## Valori alti o bassi", "", ...valori.map((v) => `- [${v.nome}](${absoluteUrl(valoreHref(v.slug))}): ${v.risposta}`), "");
    if (guide.length) righe.push("## Guide agli esami", "", ...guide.map((g) => `- [${g.title}](${absoluteUrl(`/guide/${g.slug}`)}): ${g.summary}`), "");
  }
  return new Response(righe.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
