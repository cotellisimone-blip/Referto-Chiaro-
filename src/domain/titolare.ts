/**
 * Chi c'è dietro Cura Privata: dati del titolare mostrati sul sito pubblico.
 * Si leggono dall'ambiente al momento della build (le pagine sono statiche). Finché nome e P.IVA non ci sono,
 * il sito NON mostra un blocco vuoto o inventato: lo nasconde. Nessun dato di esempio.
 */
type Env = Record<string, string | undefined>;

export interface Titolare {
  name: string;
  vat: string;
  address?: string;
  email?: string;
  pec?: string;
}

const clean = (v: string | undefined) => {
  const t = v?.trim();
  return t ? t : undefined;
};

export function readTitolare(env: Env = process.env): Titolare | null {
  const name = clean(env.PUBLIC_OWNER_NAME);
  const vat = clean(env.PUBLIC_OWNER_VAT);
  if (!name || !vat) return null;
  return { name, vat, address: clean(env.PUBLIC_OWNER_ADDRESS), email: clean(env.PUBLIC_OWNER_EMAIL), pec: clean(env.PUBLIC_OWNER_PEC) };
}

/**
 * 5/12/2026 (punto 9 dei «20 punti»): la persona dietro Cura Privata, con nome e faccia. Nella salute la fiducia è il
 * primo freno: chi compra vuole sapere chi c'è dall'altra parte. Si mostra solo con i dati veri.
 *   PUBLIC_FONDATORE="Nome Cognome|Fondatore|Perché ho creato Cura Privata, in una o due frasi."
 *   PUBLIC_FONDATORE_FOTO="/media/fondatore.jpg"   (facoltativa, file in public/, foto vera con il permesso)
 */
export interface Fondatore {
  nome: string;
  ruolo: string;
  frase: string;
  foto?: string;
}

export function readFondatore(env: Env = process.env): Fondatore | null {
  const [nome, ruolo, frase] = (env.PUBLIC_FONDATORE ?? "").split("|").map((x) => x.trim());
  if (!nome || nome.length < 3 || !ruolo || !frase || frase.length < 20) return null;
  const foto = clean(env.PUBLIC_FONDATORE_FOTO);
  return { nome: nome.slice(0, 80), ruolo: ruolo.slice(0, 60), frase: frase.slice(0, 400), ...(foto && /^\/[a-z0-9/_.-]+\.(jpe?g|png|webp)$/i.test(foto) ? { foto } : {}) };
}

/**
 * Dove stanno i dati: la regione dei server scelta nella guida alla messa online (Vercel fra1 e Neon Francoforte,
 * email Resend in Irlanda). DATI_REGIONE la cambia se il deploy cambia.
 */
export function regioneDati(env: Env = process.env): string {
  return clean(env.DATI_REGIONE) ?? "nell'Unione europea, su server a Francoforte (Germania)";
}
