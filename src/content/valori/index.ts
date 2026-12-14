import { VALORI } from "./voci";
import type { Valore } from "./schema";

export { VALORI };
export type { Valore };

const BY_SLUG = new Map(VALORI.map((v) => [v.slug, v]));

export function getValore(slug: string): Valore | undefined {
  return BY_SLUG.get(slug);
}

export function valoreHref(slug: string): string {
  return `/valori/${slug}`;
}

/** Le pagine per valore che partono da una guida (es. «tsh» → TSH alto, TSH basso). */
export function valoriPerGuida(guida: string): Valore[] {
  return VALORI.filter((v) => v.guida === guida);
}
