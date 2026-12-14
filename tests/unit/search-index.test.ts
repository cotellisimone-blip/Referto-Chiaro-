import { describe, expect, it } from "vitest";
import { buildSearchIndex, normalizeQuery, searchIndex } from "@/lib/search-index";

const index = buildSearchIndex();

describe("ricerca del sito", () => {
  it("indicizza guide, glossario e pagine senza testi lunghi", () => {
    expect(index.filter((i) => i.kind === "guida").length).toBeGreaterThanOrEqual(85);
    expect(index.filter((i) => i.kind === "termine").length).toBeGreaterThanOrEqual(100);
    expect(index.some((i) => i.href === "/strumenti/domande-per-il-medico")).toBe(true);
    for (const i of index) expect(i.context.length).toBeLessThanOrEqual(120);
    // 5/12/2026: +26 pagine «valore alto/basso» (circa 5 KB).
    // 11/12/2026: +25 pagine del percorso alimentazione (circa 3 KB).
    // 11/12/2026: +14 pagine e test della sezione stress (circa 2,5 KB).
    // 12/12/2026: +22 pagine e test della sezione movimento (circa 5,5 KB).
    // 12/12/2026: +17 pagine della sezione screening (circa 3,5 KB).
    // 14/12/2026: le undici pagine della sezione Esami di base portano il limite a 118 KB.
    expect(JSON.stringify(index).length).toBeLessThan(118_000);
  });

  it("una sigla trova prima la guida esatta", () => {
    const r = searchIndex(index, "tsh");
    expect(r[0]?.href).toBe("/guide/tsh");
    expect(searchIndex(index, "emocromo")[0]?.href).toBe("/guide/emocromo");
  });

  it("ignora accenti e maiuscole", () => {
    expect(normalizeQuery("  Glicèmia, a Digiuno! ")).toBe("glicemia a digiuno");
    expect(searchIndex(index, "GLICEMIA")[0]?.href).toContain("glicemia");
  });

  it("niente risultati per query vuota o senza senso", () => {
    expect(searchIndex(index, "   ")).toEqual([]);
    expect(searchIndex(index, "zzqqxx")).toEqual([]);
  });
});
