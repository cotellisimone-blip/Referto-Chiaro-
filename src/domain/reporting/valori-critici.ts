/**
 * Valori critici SCRITTI DAL LABORATORIO (19/12/2026).
 *
 * Regola legale della sezione «Capisci» (15/12/2026): non abbiamo soglie nostre di urgenza e non diciamo mai
 * «urgente» in base al numero. Se però è il laboratorio stesso a scrivere sul referto che un valore è critico
 * (o che lo ha comunicato al medico), lo riportiamo alla lettera, in cima al report, con un rimando al medico
 * e al 112. Le parole le cerchiamo solo:
 * - nella riga del valore, dopo il nome dell'esame;
 * - nella riga subito sotto, se quella riga non è un altro esame (è una nota del laboratorio).
 * Solo parole esplicite: simboli come «HH», «LL» o «!!» non bastano, perché ogni laboratorio li usa a modo suo.
 */

export interface RigaSorgente {
  page: number;
  line: number;
  text: string;
}

export interface VoceDaControllare {
  id: string;
  nome: string;
  pagina: number;
  riga: number;
  /** La riga intera, come stampata. */
  testo: string;
}

export interface SegnalazioneCritica {
  id: string;
  nome: string;
  /** Le parole del laboratorio, copiate dal referto (riga intera della nota o parte finale della riga del valore). */
  paroleDelLaboratorio: string;
  pagina: number;
  riga: number;
}

const CRITICO =
  /valor[ei]\s+critic[oi]|\bcritic[oi]\b|valor[ei]\s+(?:di\s+)?(?:panico|allarme|allerta)|\bpanic(?:o|\s+value)\b|\bcritical\b|comunicat[oaie]\s+(?:telefonicamente|al\s+(?:medico|curante|reparto))|da\s+(?:comunicare|segnalare)\s+(?:subito|urgentemente|al\s+medico)/i;

/** True se il testo contiene parole del laboratorio che segnalano un valore critico. */
export function contieneSegnalazioneCritica(testo: string): boolean {
  return CRITICO.test(testo);
}

/** Toglie dalla nota asterischi e spazi in più, senza cambiare le parole. */
const pulisci = (s: string) => s.replace(/^[\s*!#>-]+|[\s*!#<-]+$/g, "").replace(/\s{2,}/g, " ").trim();

export function segnalazioniCritiche(voci: VoceDaControllare[], righe: RigaSorgente[]): SegnalazioneCritica[] {
  const righeEsami = new Set(voci.map((v) => `${v.pagina}:${v.riga}`));
  const perChiave = new Map(righe.map((r) => [`${r.page}:${r.line}`, r.text]));
  const out: SegnalazioneCritica[] = [];
  for (const v of voci) {
    const testo = v.testo ?? "";
    const i = testo.toLowerCase().indexOf(v.nome.toLowerCase());
    const dopoIlNome = i >= 0 ? testo.slice(i + v.nome.length) : testo;
    let parole: string | null = null;
    if (contieneSegnalazioneCritica(dopoIlNome)) {
      const m = dopoIlNome.match(CRITICO)!;
      parole = pulisci(dopoIlNome.slice(m.index));
    } else {
      const chiave = `${v.pagina}:${v.riga + 1}`;
      const sotto = perChiave.get(chiave);
      if (sotto && !righeEsami.has(chiave) && contieneSegnalazioneCritica(sotto)) parole = pulisci(sotto);
    }
    if (parole) out.push({ id: v.id, nome: v.nome, paroleDelLaboratorio: parole.slice(0, 160), pagina: v.pagina, riga: v.riga });
  }
  return out;
}

/** Testo fisso del riquadro: niente giudizio sul numero, solo che cosa fare quando il laboratorio scrive così. */
export const CRITICO_TESTO = {
  titolo: (n: number) => (n === 1 ? "Il laboratorio ha segnato un valore come critico" : `Il laboratorio ha segnato ${n} valori come critici`),
  spiegazione:
    "Sono parole scritte dal laboratorio sul tuo referto, non un nostro giudizio. Quando un laboratorio scrive così, di solito avvisa anche il medico che ha chiesto l'esame.",
  cosaFare: "Ti consigliamo di sentire il tuo medico oggi stesso, anche se ti senti bene. Se stai male adesso, chiama il 112.",
} as const;
