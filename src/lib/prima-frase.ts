/** Prima frase di un paragrafo (stesso testo già validato, nessuna parola nuova). Spostata qui dalla guida il 5/12/2026. */
export function firstSentence(p: string) {
  const m = p.match(/^(.+?[.!?])(\s|$)/);
  const first = m ? m[1] : p;
  if (first.length <= 130) return first;
  // Frase lunga: ci si ferma alla prima pausa forte (due punti o punto e virgola), senza aggiungere parole.
  const cut = first.search(/[:;]/);
  if (cut > 30 && cut <= 130) return `${first.slice(0, cut)}.`;
  // Mai una frase tagliata a metà: piuttosto la frase intera.
  return first;
}
