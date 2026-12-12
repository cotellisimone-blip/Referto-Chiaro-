/**
 * Simboli della sezione screening (12/12/2026). Stesso disegno di quelli di sonno, stress e movimento: tratto su
 * 32 × 32, una campitura leggera, usati con <Ic id="sc-…" />.
 */
export function ScreeningSimboli() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      {/* Busta aperta con la lettera. */}
      <symbol id="hb-i-sc-lettera" viewBox="0 0 32 32">
        <path d="M4 13l12 8 12-8v14H4z" fill="currentColor" fillOpacity=".14" />
        <path d="M4 13v14h24V13M4 13l12 8 12-8M8 15V5h16v10M12 9h8M12 12.5h5" />
      </symbol>
      {/* Clessidra, con la sabbia che scende. */}
      <symbol id="hb-i-sc-attesa" viewBox="0 0 32 32">
        <path d="M11.2 27c.7-3 4.800-4.200 4.800-4.200s4.100 1.200 4.800 4.200z" fill="currentColor" fillOpacity=".24" />
        <path d="M8 4h16M8 28h16M10.500 4c0 6.500 5.500 7.500 5.500 12s-5.500 5.500-5.500 12M21.500 4c0 6.500-5.500 7.500-5.500 12s5.500 5.500 5.500 12M16 17.500v2" />
      </symbol>
      {/* Lente con il punto di domanda. */}
      <symbol id="hb-i-sc-richiamo" viewBox="0 0 32 32">
        <circle cx="13" cy="13" r="9" fill="currentColor" fillOpacity=".14" />
        <circle cx="13" cy="13" r="9" />
        <path d="M20 20l8 8M10.5 10.5a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1 1-1.1 1.8M13 17.5v.2" />
      </symbol>
      {/* Due persone, una più grande. */}
      <symbol id="hb-i-sc-famiglia" viewBox="0 0 32 32">
        <circle cx="11" cy="9" r="4" fill="currentColor" fillOpacity=".18" />
        <circle cx="11" cy="9" r="4" />
        <circle cx="22.5" cy="13" r="3" />
        <path d="M3.5 27c0-5 3.4-8.5 7.5-8.5s7.5 3.5 7.5 8.5M17 27c.3-3.8 2.5-6.3 5.5-6.3S28 23.2 28.5 27" />
      </symbol>
      {/* Il numero 70 in un cerchio. */}
      <symbol id="hb-i-sc-70" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="12" fill="currentColor" fillOpacity=".14" />
        <circle cx="16" cy="16" r="12" />
        <path d="M8.5 11.5h6l-4 10M21 11.5c2.2 0 3 2.2 3 5s-.8 5-3 5-3-2.2-3-5 .8-5 3-5z" />
      </symbol>
      {/* Il nastro della prevenzione del seno. */}
      <symbol id="hb-i-sc-seno" viewBox="0 0 32 32">
        <path d="M16 17.400 11 10C8.800 6.500 11.200 3 16 3s7.200 3.500 5 7z" fill="currentColor" fillOpacity=".22" />
        <path d="M8.500 28.500 21 10c2.200-3.500-.2-7-5-7s-7.200 3.500-5 7l12.500 18.500" />
      </symbol>
      {/* Utero stilizzato, con le tube e le ovaie. */}
      <symbol id="hb-i-sc-utero" viewBox="0 0 32 32">
        <path d="M9 8.500c2.500 1.800 4.500 2.300 7 2.300s4.500-.5 7-2.300c1.300 3.600.2 7.600-2.800 10.400-.9.9-1.400 1.800-1.400 3V27h-5.600v-5.100c0-1.200-.5-2.100-1.400-3-3-2.800-4.100-6.800-2.800-10.400z" fill="currentColor" fillOpacity=".18" />
        <path d="M9 8.500c2.500 1.800 4.500 2.300 7 2.300s4.500-.5 7-2.300c1.300 3.600.2 7.600-2.800 10.400-.9.9-1.400 1.800-1.400 3V27h-5.600v-5.100c0-1.200-.5-2.100-1.400-3-3-2.800-4.100-6.800-2.800-10.400zM9 8.500C7.400 6.200 4.600 6.300 3.600 9M23 8.500c1.600-2.300 4.400-2.200 5.400.5" />
        <circle cx="3.800" cy="11.800" r="2.300" />
        <circle cx="28.200" cy="11.800" r="2.300" />
      </symbol>
      {/* Il colon: la cornice che fa intorno alla pancia, con le sue pieghe. */}
      <symbol id="hb-i-sc-colon" viewBox="0 0 32 32">
        <path d="M4.500 27V11a6 6 0 0 1 6-6h11a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-5v-6h4a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-9a1 1 0 0 0-1 1v15z" fill="currentColor" fillOpacity=".18" />
        <path d="M4.500 27V11a6 6 0 0 1 6-6h11a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-5v-6h4a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-9a1 1 0 0 0-1 1v15z" />
        <path d="M4.500 15.500h2.500M4.500 21h2.500M12.500 5v2.500M19.500 5v2.500M27.500 13.500H25M27.500 19H25" />
      </symbol>
      {/* Il simbolo maschile con la goccia del prelievo. */}
      <symbol id="hb-i-sc-prostata" viewBox="0 0 32 32">
        <circle cx="12" cy="19.500" r="7.500" fill="currentColor" fillOpacity=".16" />
        <circle cx="12" cy="19.500" r="7.500" />
        <path d="M17.300 14.200 26 5.500M19.500 5.500H26V12" />
        <path d="M25.500 18.500c1.900 2.400 2.800 3.900 2.800 5.200a2.800 2.800 0 0 1-5.600 0c0-1.300.9-2.800 2.800-5.200z" fill="currentColor" fillOpacity=".24" />
      </symbol>
      {/* Due polmoni. */}
      <symbol id="hb-i-sc-polmone" viewBox="0 0 32 32">
        <path d="M13 11c-5 0-8 7-8 13 0 2 1 3 3 3 3 0 5-2 5-5zM19 11c5 0 8 7 8 13 0 2-1 3-3 3-3 0-5-2-5-5z" fill="currentColor" fillOpacity=".16" />
        <path d="M13 11c-5 0-8 7-8 13 0 2 1 3 3 3 3 0 5-2 5-5V11zM19 11c5 0 8 7 8 13 0 2-1 3-3 3-3 0-5-2-5-5V11zM16 4v10M16 13l-3 3M16 13l3 3" />
      </symbol>
      {/* Fegato. */}
      <symbol id="hb-i-sc-fegato" viewBox="0 0 32 32">
        <path d="M3.500 15.500C3.500 9.500 8 6.500 15 6.500c5.800 0 9.800.9 12 2.500 2 1.400 2.100 3.900.3 5.500-1.800 1.600-4.300 2.200-6.800 3-3 1-4.700 3.100-6.400 5.500-1.900 2.600-5.300 2.800-7.700.2-1.900-2.100-2.900-4.700-2.900-7.700z" fill="currentColor" fillOpacity=".18" />
        <path d="M3.500 15.500C3.500 9.500 8 6.500 15 6.500c5.800 0 9.800.9 12 2.500 2 1.400 2.100 3.900.3 5.500-1.800 1.600-4.300 2.200-6.800 3-3 1-4.700 3.100-6.400 5.500-1.900 2.600-5.300 2.800-7.700.2-1.900-2.100-2.900-4.700-2.900-7.700zM17.500 6.600c-.6 3.800.4 7 3 10.900" />
      </symbol>
      {/* Griglia di pallini, uno pieno. */}
      <symbol id="hb-i-sc-numeri" viewBox="0 0 32 32">
        <circle cx="7" cy="7" r="2.6" /><circle cx="16" cy="7" r="2.6" /><circle cx="25" cy="7" r="2.6" />
        <circle cx="7" cy="16" r="2.6" /><circle cx="16" cy="16" r="2.6" fill="currentColor" /><circle cx="25" cy="16" r="2.6" />
        <circle cx="7" cy="25" r="2.6" /><circle cx="16" cy="25" r="2.6" /><circle cx="25" cy="25" r="2.6" fill="currentColor" fillOpacity=".35" />
      </symbol>
      {/* Siringa e scudo con la spunta. */}
      <symbol id="hb-i-sc-vaccino" viewBox="0 0 32 32">
        <path d="M21 13.500l5.500 2v5c0 4-3.300 6.500-5.500 7.500-2.200-1-5.500-3.500-5.500-7.500v-5z" fill="currentColor" fillOpacity=".18" />
        <path d="M21 13.500l5.500 2v5c0 4-3.300 6.500-5.500 7.500-2.200-1-5.500-3.500-5.500-7.500v-5zM18.600 20.800l1.800 1.800 3.200-3.800" />
        <path d="M6.500 10 10 6.500l5.500 5.500L12 15.500z" fill="currentColor" fillOpacity=".18" />
        <path d="M3.500 6.500l3-3M5 5l3.200 3.200M6.500 10 10 6.500l5.500 5.500L12 15.500zM13.800 13.800l1.700 1.700" />
      </symbol>
      {/* Fumetto con il punto esclamativo barrato. */}
      <symbol id="hb-i-sc-miti" viewBox="0 0 32 32">
        <path d="M5 6h22v15H14l-6 5v-5H5z" fill="currentColor" fillOpacity=".14" />
        <path d="M5 6h22v15H14l-6 5v-5H5zM11 10l10 7M21 10l-10 7" />
      </symbol>
      {/* Un pezzo di puzzle. */}
      <symbol id="hb-i-sc-particolari" viewBox="0 0 32 32">
        <path d="M6 28v-5a3 3 0 1 0 0-6v-6h6a3 3 0 1 1 6 0h6v6a3 3 0 1 1 0 6v5z" fill="currentColor" fillOpacity=".16" />
        <path d="M6 28v-5a3 3 0 1 0 0-6v-6h6a3 3 0 1 1 6 0h6v6a3 3 0 1 1 0 6v5z" />
      </symbol>
      {/* Campanello. */}
      <symbol id="hb-i-sc-subito" viewBox="0 0 32 32">
        <path d="M8 22V14a8 8 0 0 1 16 0v8l2 3H6z" fill="currentColor" fillOpacity=".16" />
        <path d="M8 22V14a8 8 0 0 1 16 0v8l2 3H6zM13 28h6M16 3v3M3 10l3 1M29 10l-3 1" />
      </symbol>
      {/* Bilancia a due piatti. */}
      <symbol id="hb-i-sc-decidere" viewBox="0 0 32 32">
        <path d="M3 18h10l-5-9zM19 18h10l-5-9z" fill="currentColor" fillOpacity=".16" />
        <path d="M16 4v23M9 27h14M6 9h20M3 18l5-9 5 9a5 5 0 0 1-10 0zM19 18l5-9 5 9a5 5 0 0 1-10 0z" />
      </symbol>
      {/* Calendario con la spunta: «che cosa mi spetta». */}
      <symbol id="hb-i-sc-spetta" viewBox="0 0 32 32">
        <rect x="4" y="7" width="24" height="21" rx="4" fill="currentColor" fillOpacity=".14" />
        <rect x="4" y="7" width="24" height="21" rx="4" />
        <path d="M4 13h24M10 4v6M22 4v6M11 20l3.5 3.5L21 17" />
      </symbol>
    </svg>
  );
}
