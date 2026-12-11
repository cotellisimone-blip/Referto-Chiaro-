/**
 * Simboli del percorso alimentazione (11/12/2026). Stesso disegno degli altri (tratto 2,1 su 32 × 32, una campitura
 * leggera), usati con <Ic id="a-…" />.
 */
export function AlimSimboli() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      {/* Quaderno del diario. */}
      <symbol id="hb-i-a-quaderno" viewBox="0 0 32 32">
        <rect x="7" y="4" width="19" height="24" rx="3" fill="currentColor" fillOpacity=".16" />
        <path d="M11 4v24M15 11h7M15 16h7M15 21h4M4.5 9h4M4.5 15h4M4.5 21h4" />
      </symbol>
      {/* Piatto diviso in quattro. */}
      <symbol id="hb-i-a-piatto" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="12" />
        <path d="M16 6a10 10 0 0 0 0 20z" fill="currentColor" fillOpacity=".2" />
        <path d="M16 4v24M16 16h12" />
      </symbol>
      {/* Orologio. */}
      <symbol id="hb-i-a-orologio" viewBox="0 0 32 32">
        <circle cx="16" cy="17" r="11" fill="currentColor" fillOpacity=".14" />
        <path d="M16 10v7l5 3M12.5 3h7M16 3v3" />
      </symbol>
      {/* Etichetta con le righe della tabella. */}
      <symbol id="hb-i-a-etichetta" viewBox="0 0 32 32">
        <path d="M5 6h16l6 6v14H5z" fill="currentColor" fillOpacity=".15" />
        <path d="M9 13h10M9 17.5h13M9 22h7M21 6v6h6" />
      </symbol>
      {/* Cucchiaino con i granelli. */}
      <symbol id="hb-i-a-cucchiaino" viewBox="0 0 32 32">
        <ellipse cx="11" cy="11" rx="6" ry="4.5" transform="rotate(-35 11 11)" fill="currentColor" fillOpacity=".2" />
        <path d="M15 15l12 12M22 5.5h.01M25.5 9h.01M19 3h.01" />
      </symbol>
      {/* Goccia d'olio. */}
      <symbol id="hb-i-a-goccia-olio" viewBox="0 0 32 32">
        <path d="M16 3c5 7 9 11.5 9 16.5a9 9 0 0 1-18 0C7 14.5 11 10 16 3z" fill="currentColor" fillOpacity=".2" />
        <path d="M12 20a4 4 0 0 0 4 4" />
      </symbol>
      {/* Uovo. */}
      <symbol id="hb-i-a-uovo" viewBox="0 0 32 32">
        <path d="M16 3.5c5 0 9.5 8 9.5 14.5a9.5 9.5 0 0 1-19 0C6.5 11.5 11 3.5 16 3.5z" fill="currentColor" fillOpacity=".16" />
        <path d="M11.5 18a4.5 4.5 0 0 0 4.5 4.5" />
      </symbol>
      {/* Spiga. */}
      <symbol id="hb-i-a-spiga" viewBox="0 0 32 32">
        <path d="M16 29V8" />
        <path d="M16 12c-3-1-5-3.5-5-6.5 3 1 5 3.5 5 6.5zM16 12c3-1 5-3.5 5-6.5-3 1-5 3.5-5 6.5zM16 18c-3-1-5-3.5-5-6.5 3 1 5 3.5 5 6.5zM16 18c3-1 5-3.5 5-6.5-3 1-5 3.5-5 6.5zM16 24c-3-1-5-3.5-5-6.5 3 1 5 3.5 5 6.5zM16 24c3-1 5-3.5 5-6.5-3 1-5 3.5-5 6.5z" fill="currentColor" fillOpacity=".2" />
      </symbol>
      {/* Bicchiere d'acqua. */}
      <symbol id="hb-i-a-bicchiere" viewBox="0 0 32 32">
        <path d="M8 4h16l-2.2 23H10.2z" />
        <path d="M9 13h14l-1.4 14H10.4z" fill="currentColor" fillOpacity=".22" />
      </symbol>
      {/* Carrello. */}
      <symbol id="hb-i-a-carrello" viewBox="0 0 32 32">
        <path d="M3 5h4l3 15h15l3-10H8.5" />
        <path d="M10 20l-1.5-10H28l-3 10z" fill="currentColor" fillOpacity=".16" />
        <circle cx="12" cy="26" r="2" />
        <circle cx="23" cy="26" r="2" />
      </symbol>
      {/* Cuore dentro un piatto: mangiare e sentire. */}
      <symbol id="hb-i-a-cuore-piatto" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="12.5" />
        <path d="M16 22s-6-3.6-6-7.6A3.4 3.4 0 0 1 16 12a3.4 3.4 0 0 1 6 2.4c0 4-6 7.6-6 7.6z" fill="currentColor" fillOpacity=".22" />
      </symbol>
      {/* Sentiero che sale. */}
      <symbol id="hb-i-a-sentiero" viewBox="0 0 32 32">
        <path d="M6 28c4-4 12-3 12-8s-8-4-8-9 6-6 10-7" />
        <circle cx="23" cy="4.5" r="2.5" fill="currentColor" fillOpacity=".25" />
        <path d="M3 28h26" />
      </symbol>
      {/* Foglia di olivo. */}
      <symbol id="hb-i-a-foglia" viewBox="0 0 32 32">
        <path d="M5 27C7 13 15 6 27 5c-1 12-8 20-22 22z" fill="currentColor" fillOpacity=".18" />
        <path d="M5 27L20 12M12 20h5M15 16.5v-4" />
      </symbol>
      {/* Germoglio. */}
      <symbol id="hb-i-a-germoglio" viewBox="0 0 32 32">
        <path d="M16 28V15" />
        <path d="M16 16c0-5-4-8-10-8 0 5 4 8 10 8zM16 13c0-5 4-8 10-8 0 5-4 8-10 8z" fill="currentColor" fillOpacity=".2" />
        <path d="M9 28h14" />
      </symbol>
      {/* Fiamma: i grassi usati come carburante. */}
      <symbol id="hb-i-a-fiamma" viewBox="0 0 32 32">
        <path d="M16 3c1 5 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1.5 4.5 3 5-1-5 0-9 1-13z" fill="currentColor" fillOpacity=".2" />
      </symbol>
      {/* Lente: mettere alla prova. */}
      <symbol id="hb-i-a-lente" viewBox="0 0 32 32">
        <circle cx="13.5" cy="13.5" r="8.5" fill="currentColor" fillOpacity=".15" />
        <path d="M20 20l8 8M10 13.5h7M13.5 10v7" />
      </symbol>
    </svg>
  );
}
