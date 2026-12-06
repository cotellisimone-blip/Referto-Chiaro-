/**
 * Icone a due toni della home «chiara e scura» (19/11/2026): il tratto prende il colore della tessera, il riempimento è
 * lo stesso colore molto leggero. Un solo foglio di simboli, usato con <use href="#hb-i-…">.
 */
export function HomeSimboli() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <symbol id="hb-i-pr" viewBox="0 0 32 32">
        <circle cx="13" cy="10" r="5" fill="currentColor" fillOpacity=".2" />
        <path d="M4 27c0-5 4-9 9-9 2 0 3.6.5 5 1.4" />
        <path d="M19 24l3 3 6-7" />
      </symbol>
      <symbol id="hb-i-es" viewBox="0 0 32 32">
        <path d="M9.2 19h13.6l2.7 5a3 3 0 0 1-2.6 4.5H9.1A3 3 0 0 1 6.5 24z" fill="currentColor" fillOpacity=".22" stroke="none" />
        <path d="M12 4h8M13 4v8L6.5 24a3 3 0 0 0 2.6 4.5h13.8a3 3 0 0 0 2.6-4.5L19 12V4" />
        <path d="M9.5 19h13" />
      </symbol>
      <symbol id="hb-i-re" viewBox="0 0 32 32">
        <path d="M8 4h11l6 6v18H8z" fill="currentColor" fillOpacity=".16" />
        <path d="M19 4v6h6M12 16h9M12 21h6" />
      </symbol>
      <symbol id="hb-i-gu" viewBox="0 0 32 32">
        <path d="M7 7a3 3 0 0 1 3-3h15v20H10a3 3 0 0 0-3 3z" fill="currentColor" fillOpacity=".16" />
        <path d="M7 27a2 2 0 0 0 2 2h16" />
        <path d="M16 4v9l2.5-2 2.5 2V4" fill="currentColor" fillOpacity=".3" />
      </symbol>
      {/* 22/11/2026: il sonno (passo 5) e il secondo parere (passo 4). */}
      <symbol id="hb-i-so" viewBox="0 0 32 32">
        <path d="M25 19.5A10 10 0 0 1 12.5 7a10 10 0 1 0 12.5 12.5z" fill="currentColor" fillOpacity=".18" />
        <path d="M25 19.5A10 10 0 0 1 12.5 7a10 10 0 1 0 12.5 12.5z" />
        <path d="M21 6.5v3M19.5 8h3" />
      </symbol>
      <symbol id="hb-i-pa" viewBox="0 0 32 32">
        <path d="M7 4h13l5 5v19H7z" fill="currentColor" fillOpacity=".16" stroke="none" />
        <path d="M7 4h13l5 5v19H7z" />
        <path d="M11 13h10M11 17h7" />
        <circle cx="21" cy="22" r="3.2" />
        <path d="m23.3 24.3 2.4 2.4" />
      </symbol>
      <symbol id="hb-i-me" viewBox="0 0 32 32">
        <path d="M9 4H7v7a6 6 0 0 0 12 0V4h-2" />
        <path d="M13 17v3a6 6 0 0 0 12 0v-2" />
        <circle cx="25" cy="15" r="3" fill="currentColor" fillOpacity=".3" />
      </symbol>
      <symbol id="hb-i-video" viewBox="0 0 32 32">
        <rect x="3.5" y="9" width="17" height="14" rx="3.5" fill="currentColor" fillOpacity=".18" />
        <path d="M20.5 14.5l8-4.5v12l-8-4.5" />
      </symbol>
      <symbol id="hb-i-casa" viewBox="0 0 32 32">
        <path d="M8 12l8-7 8 7v15H8z" fill="currentColor" fillOpacity=".18" stroke="none" />
        <path d="M4.5 15L16 5l11.5 10" />
        <path d="M8 13v14h16V13" />
        <path d="M13.5 27v-7h5v7" />
      </symbol>
      <symbol id="hb-i-sc" viewBox="0 0 32 32">
        <path d="M7 6h18v22H7z" fill="currentColor" fillOpacity=".16" stroke="none" />
        <path d="M12 4h8v4h-8z" />
        <path d="M10 6H7v22h18V6h-3" />
        <path d="M11.5 18.5l3 3 6-6.5" />
      </symbol>
      <symbol id="hb-i-in" viewBox="0 0 32 32">
        <rect x="5" y="11" width="22" height="10" rx="5" transform="rotate(-35 16 16)" fill="currentColor" fillOpacity=".2" />
        <path d="M12.6 11.2l6.8 9.6" />
      </symbol>
      <symbol id="hb-i-mi" viewBox="0 0 32 32">
        <path d="M9 6c-3 0-4 3-4 5s2 4 5 4h12c3 0 5 2 5 4.5S25 24 22 24H12c-2 0-3 1-3 2.5" />
        <circle cx="12" cy="10.5" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="16.5" cy="10.5" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="20" cy="19.5" r="1.1" fill="currentColor" stroke="none" />
      </symbol>
      <symbol id="hb-i-al" viewBox="0 0 32 32">
        <path d="M6 26C6 14 14 6 26 6c0 12-8 20-20 20z" fill="currentColor" fillOpacity=".2" />
        <path d="M6 26L18 14" />
      </symbol>
      {/* 5/12/2026: movimento e stress (passo 5, «60 miglioramenti» 1.16). */}
      <symbol id="hb-i-mo" viewBox="0 0 32 32">
        <circle cx="19" cy="6.5" r="2.8" fill="currentColor" fillOpacity=".2" />
        <path d="M13 28l4-8-4-3 3-6 5 4 4 1M17 20l4 3v5M13 11l-5 3" />
      </symbol>
      <symbol id="hb-i-st" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="11" fill="currentColor" fillOpacity=".14" />
        <path d="M6 16c3-4 5-4 8 0s5 4 8 0 3-3 4-1" />
        <path d="M9 22c2-2 4-2 7 0s5 2 7 0" />
      </symbol>
      <symbol id="hb-i-vi" viewBox="0 0 32 32">
        <path d="M16 28s9-8 9-15a9 9 0 0 0-18 0c0 7 9 15 9 15z" fill="currentColor" fillOpacity=".18" />
        <path d="M16 9v8M12 13h8" />
      </symbol>
      <symbol id="hb-i-te" viewBox="0 0 32 32">
        <path d="M5 23l7-7 5 4 9-10v18H5z" fill="currentColor" fillOpacity=".16" stroke="none" />
        <path d="M5 23l7-7 5 4 9-10" />
        <path d="M20 10h6v6" />
        <path d="M5 28h22" />
      </symbol>
      <symbol id="hb-i-sh" viewBox="0 0 32 32">
        <path d="M7 11h18l-1.5 16h-15z" fill="currentColor" fillOpacity=".18" />
        <path d="M12 11V9a4 4 0 0 1 8 0v2" />
      </symbol>
      <symbol id="hb-i-dono" viewBox="0 0 24 24">
        <rect x="4" y="8.5" width="16" height="4" rx="1.2" fill="currentColor" fillOpacity=".22" />
        <path d="M6 12.5V20h12v-7.5M12 8.5V20" />
        <path d="M12 8.5c-1.3-3.6-5.4-4.3-5.6-1.8-.1 1.5 2.3 1.8 5.6 1.8zm0 0c1.3-3.6 5.4-4.3 5.6-1.8.1 1.5-2.3 1.8-5.6 1.8z" />
      </symbol>
      <symbol id="hb-i-scudo" viewBox="0 0 24 24">
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" fill="currentColor" fillOpacity=".2" />
        <path d="M9 11.8l2.2 2.2 4-4.3" />
      </symbol>
      <symbol id="hb-i-bilancia" viewBox="0 0 24 24">
        <path d="M12 4v16M8 20h8M5 7.5h14" />
        <path d="M5 7.5l-2.6 6a2.9 2.9 0 0 0 5.2 0z" fill="currentColor" fillOpacity=".22" />
        <path d="M19 7.5l-2.6 6a2.9 2.9 0 0 0 5.2 0z" fill="currentColor" fillOpacity=".22" />
      </symbol>
      <symbol id="hb-i-lucchetto" viewBox="0 0 24 24">
        <rect x="5" y="10.5" width="14" height="10" rx="2.6" fill="currentColor" fillOpacity=".22" />
        <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.2" />
      </symbol>
      <symbol id="hb-i-go" viewBox="0 0 24 24">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </symbol>
    </svg>
  );
}

/** Un simbolo del foglio. `className` decide tratto e misura (hb-ic, oppure dentro hb-wi/hb-st/hb-conn/hb-art). */
export function Ic({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={`#hb-i-${id}`} />
    </svg>
  );
}
