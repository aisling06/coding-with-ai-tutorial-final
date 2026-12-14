// Hand-drawn SVG pictures in a cozy "felt and stitches" style. Each function returns an SVG
// string. The dashed cream lines are the stitches that make things look sewn.
const R = '#b8322f';   // berry red
const RD = '#8e2321';  // dark red
const G = '#2f5240';   // pine green
const GL = '#7d9a7a';  // sage
const C = '#f5ecd9';   // cream
const C2 = '#e3d2b0';  // oat
const Y = '#d9a441';   // mustard
const W = '#8a5a3b';   // wood
const WL = '#b98559';  // light wood
const K = '#3a2e26';   // ink
const P = '#e8a99a';   // rose

const ST = `fill="none" stroke="${C}" stroke-width="1.3" stroke-dasharray="2.2 2" stroke-linecap="round"`;
const svg = (body, vb = '0 0 64 64') =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

// ---------- gifts (the shelf) ----------
const GIFT_ART = {
  candle: `
    <rect x="17" y="24" width="30" height="31" rx="7" fill="${G}"/>
    <rect x="20.5" y="27.5" width="23" height="24" rx="4.5" ${ST}/>
    <rect x="23" y="34" width="18" height="11" rx="2" fill="${C}"/>
    <path d="M27 40c2-3 4-3 5 0 1-3 3-3 5 0" fill="none" stroke="${G}" stroke-width="1.3"/>
    <circle cx="32" cy="38.5" r="1.8" fill="${R}"/>
    <line x1="32" y1="24" x2="32" y2="19" stroke="${K}" stroke-width="1.6"/>
    <path d="M32 7c5 6 6 9 3 12-1.5 1.5-4.5 1.5-6 0-3-3-2-6 3-12z" fill="${Y}"/>
    <path d="M32 12c2 3 2.5 4.5 1 6-.6.6-1.4.6-2 0-1.5-1.5-1-3 1-6z" fill="${C}"/>`,
  socks: `
    <path d="M22 14h18v22c0 2 1 3.5 3 4.5l3.5 2c5 3 3.5 11-3 11.5l-8.5.5C28 55 22 51 22 45z" fill="${R}"/>
    <path d="M25 18h12v18.5c0 3 1.5 5 4 6.3l2.7 1.6c2.5 1.6 1.6 5.6-1.5 5.8l-8 .5c-5 .3-9.2-2.5-9.2-6.7z" ${ST}/>
    <rect x="19.5" y="8" width="23" height="10" rx="4" fill="${C}"/>
    <path d="M23 13h16" stroke="${C2}" stroke-width="2" stroke-linecap="round"/>
    <path d="M28 26l3 3 3-3M28 32l3 3 3-3" fill="none" stroke="${C}" stroke-width="1.6" stroke-linecap="round"/>`,
  record: `
    <rect x="7" y="13" width="50" height="40" rx="6" fill="${W}"/>
    <rect x="10.5" y="16.5" width="43" height="33" rx="4" ${ST}/>
    <circle cx="28" cy="33" r="13.5" fill="${K}"/>
    <circle cx="28" cy="33" r="9.5" fill="none" stroke="#5a4a40" stroke-width="1"/>
    <circle cx="28" cy="33" r="4.5" fill="${R}"/>
    <circle cx="28" cy="33" r="1" fill="${C}"/>
    <circle cx="48" cy="20" r="3.2" fill="${C}"/>
    <path d="M48 20l-2 14-6 3" fill="none" stroke="${C}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="49" cy="45" r="2" fill="${Y}"/>`,
  snowglobe: `
    <circle cx="32" cy="28" r="20" fill="#d6e4e0"/>
    <path d="M13 34c6-4 12-5 19-3s13 1 19-2v1a20 20 0 0 1-38 4z" fill="${C}"/>
    <path d="M24 31l6-12 6 12z" fill="${G}"/><path d="M26 25l4-8 4 8z" fill="${GL}"/>
    <rect x="38" y="24" width="8" height="7" fill="${R}"/><path d="M37 24l5-4 5 4z" fill="${C}"/>
    <circle cx="20" cy="18" r="1.3" fill="#fff"/><circle cx="40" cy="14" r="1.2" fill="#fff"/>
    <circle cx="45" cy="20" r="1" fill="#fff"/><circle cx="25" cy="13" r="1" fill="#fff"/>
    <path d="M18 16a16 16 0 0 1 8-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>
    <path d="M17 47h30l-3 10H20z" fill="${W}"/>
    <path d="M20 51h24" ${ST}/>`,
  blanket: `
    <rect x="9" y="20" width="46" height="31" rx="5" fill="${R}"/>
    <g stroke="${C}" stroke-width="3" opacity=".55"><line x1="21" y1="20" x2="21" y2="51"/><line x1="32" y1="20" x2="32" y2="51"/><line x1="43" y1="20" x2="43" y2="51"/>
    <line x1="9" y1="31" x2="55" y2="31"/><line x1="9" y1="41" x2="55" y2="41"/></g>
    <g stroke="${G}" stroke-width="1.2" opacity=".7"><line x1="26" y1="20" x2="26" y2="51"/><line x1="38" y1="20" x2="38" y2="51"/><line x1="9" y1="36" x2="55" y2="36"/></g>
    <rect x="9" y="15" width="46" height="9" rx="4" fill="${RD}"/>
    <path d="M11 54v4M16 54v4M21 54v4M26 54v4M31 54v4M36 54v4M41 54v4M46 54v4M51 54v4" stroke="${C2}" stroke-width="1.6" stroke-linecap="round"/>`,
  cocoa: `
    <path d="M40 30h4a7 7 0 0 1 0 14h-4" fill="none" stroke="${C}" stroke-width="4.5"/>
    <rect x="13" y="24" width="30" height="31" rx="7" fill="${C}"/>
    <rect x="16.5" y="28" width="23" height="23" rx="4.5" fill="none" stroke="${C2}" stroke-width="1.3" stroke-dasharray="2.2 2"/>
    <ellipse cx="28" cy="25" rx="14" ry="4" fill="${W}"/>
    <rect x="20" y="20" width="6" height="6" rx="1.5" fill="#fff"/><rect x="28" y="19" width="6" height="6" rx="1.5" fill="#fff" transform="rotate(12 31 22)"/>
    <path d="M25 40l3-4 3 4-3 4z" fill="${R}"/><circle cx="22" cy="40" r="1.5" fill="${G}"/><circle cx="34" cy="40" r="1.5" fill="${G}"/>
    <path d="M22 15c-2-3 2-4 0-7M30 14c-2-3 2-4 0-7M38 15c-2-3 2-4 0-7" fill="none" stroke="${C2}" stroke-width="1.8" stroke-linecap="round"/>`,
  camera: `
    <rect x="9" y="16" width="46" height="37" rx="9" fill="${GL}"/>
    <rect x="12.5" y="19.5" width="39" height="30" rx="6.5" ${ST}/>
    <rect x="9" y="16" width="46" height="9" rx="4" fill="${C}"/>
    <circle cx="32" cy="37" r="11" fill="${C}"/><circle cx="32" cy="37" r="7" fill="${K}"/>
    <circle cx="29.5" cy="34.5" r="2" fill="#fff" opacity=".7"/>
    <rect x="44" y="27" width="6" height="4" rx="1" fill="${Y}"/>
    <circle cx="16" cy="29" r="2" fill="${R}"/>`,
  sweater: `
    <path d="M21 12l-12 7 5 13 6-3v24h24V29l6 3 5-13-12-7c-2 4-6 6-11 6s-9-2-11-6z" fill="${R}"/>
    <path d="M20 32h24" stroke="${C}" stroke-width="5"/>
    <path d="M20 32l3-2.5 3 2.5 3-2.5 3 2.5 3-2.5 3 2.5 3-2.5 3 2.5" fill="none" stroke="${G}" stroke-width="1.4"/>
    <path d="M32 37l-5 9h10z" fill="${G}"/><circle cx="32" cy="36" r="1.6" fill="${Y}"/>
    <path d="M20 50h24" ${ST}/>
    <path d="M27 12.5c1.5 2 3 3 5 3s3.5-1 5-3" fill="none" stroke="${RD}" stroke-width="2"/>`,
  beanie: `
    <path d="M13 44c0-15 8.5-25 19-25s19 10 19 25z" fill="${R}"/>
    <path d="M18 36l4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4" fill="none" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="11" y="42" width="42" height="11" rx="5" fill="${C}"/>
    <g stroke="${C2}" stroke-width="1.6"><line x1="17" y1="44" x2="17" y2="51"/><line x1="22" y1="44" x2="22" y2="51"/><line x1="27" y1="44" x2="27" y2="51"/><line x1="32" y1="44" x2="32" y2="51"/><line x1="37" y1="44" x2="37" y2="51"/><line x1="42" y1="44" x2="42" y2="51"/><line x1="47" y1="44" x2="47" y2="51"/></g>
    <circle cx="32" cy="16" r="7" fill="${C}"/><circle cx="29.5" cy="14" r="2" fill="#fff" opacity=".7"/>`,
  wallet: `
    <rect x="11" y="18" width="42" height="32" rx="7" fill="${R}"/>
    <rect x="14.5" y="21.5" width="35" height="25" rx="4.5" ${ST}/>
    <path d="M11 26h42v4a6 6 0 0 1-6 6H17a6 6 0 0 1-6-6z" fill="${RD}"/>
    <circle cx="32" cy="34" r="3.5" fill="${Y}"/>
    <path d="M20 42c0-1.6 2-1.6 2 0 0-1.6 2-1.6 2 0 0 1.4-2 2.4-2 2.4s-2-1-2-2.4zM40 42c0-1.6 2-1.6 2 0 0-1.6 2-1.6 2 0 0 1.4-2 2.4-2 2.4s-2-1-2-2.4z" fill="${P}"/>`,
  radio: `
    <line x1="42" y1="21" x2="52" y2="7" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/><circle cx="52" cy="7" r="1.8" fill="${R}"/>
    <rect x="8" y="20" width="48" height="33" rx="8" fill="${WL}"/>
    <rect x="11.5" y="23.5" width="41" height="26" rx="5" ${ST}/>
    <circle cx="24" cy="37" r="9.5" fill="${C}"/>
    <g fill="${W}"><circle cx="21" cy="34" r="1.2"/><circle cx="24" cy="34" r="1.2"/><circle cx="27" cy="34" r="1.2"/><circle cx="21" cy="37" r="1.2"/><circle cx="24" cy="37" r="1.2"/><circle cx="27" cy="37" r="1.2"/><circle cx="21" cy="40" r="1.2"/><circle cx="24" cy="40" r="1.2"/><circle cx="27" cy="40" r="1.2"/></g>
    <rect x="37" y="29" width="13" height="7" rx="2" fill="${Y}"/><line x1="41" y1="29" x2="41" y2="36" stroke="${R}" stroke-width="1.4"/>
    <circle cx="40" cy="43" r="2.6" fill="${G}"/><circle cx="47" cy="43" r="2.6" fill="${G}"/>`,
  perfume: `
    <rect x="27" y="12" width="10" height="8" rx="2" fill="${Y}"/>
    <rect x="29" y="19" width="6" height="6" fill="${C2}"/>
    <rect x="18" y="24" width="28" height="31" rx="7" fill="#e6efee" stroke="#c9d6d4" stroke-width="1.5"/>
    <path d="M20 38h24v10a5 5 0 0 1-5 5H25a5 5 0 0 1-5-5z" fill="${P}" opacity=".85"/>
    <rect x="24" y="31" width="16" height="9" rx="1.5" fill="${C}"/>
    <path d="M28 35.5h8" stroke="${R}" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M22 28v8" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`,
  bear: `
    <circle cx="19" cy="15" r="6" fill="${WL}"/><circle cx="45" cy="15" r="6" fill="${WL}"/>
    <circle cx="19" cy="15" r="3" fill="${P}"/><circle cx="45" cy="15" r="3" fill="${P}"/>
    <ellipse cx="32" cy="47" rx="14" ry="11" fill="${WL}"/>
    <circle cx="32" cy="26" r="14" fill="${WL}"/>
    <ellipse cx="32" cy="31" rx="6.5" ry="5" fill="${C}"/>
    <circle cx="26.5" cy="24" r="1.7" fill="${K}"/><circle cx="37.5" cy="24" r="1.7" fill="${K}"/>
    <ellipse cx="32" cy="29.5" rx="2" ry="1.4" fill="${K}"/>
    <path d="M18 38c8 4 20 4 28 0v4c-8 4-20 4-28 0z" fill="${R}"/><path d="M40 41l3 9h-5z" fill="${R}"/>
    <ellipse cx="32" cy="49" rx="6" ry="5" fill="none" stroke="${C}" stroke-width="1.2" stroke-dasharray="2 2"/>`,
  champagne: `
    <path d="M27 6h10v9c0 3 7 7 7 15v22a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V30c0-8 7-12 7-15z" fill="${G}"/>
    <path d="M27 6h10v10H27z" fill="${Y}"/>
    <rect x="22" y="33" width="20" height="13" rx="2" fill="${C}"/>
    <path d="M27 39.5h10" stroke="${R}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M23 50h18" ${ST}/>
    <path d="M24 26c-2 6-1 14 0 20" stroke="#fff" stroke-width="1.8" opacity=".35" fill="none" stroke-linecap="round"/>
    <path d="M37 18c5 0 9 3 10 6-4 1-8 0-10-3" fill="${R}"/>`,
  boots: `
    <path d="M10 22h17v20c0 3 3 4 6 5 3 1 4 3 4 6v2H12a2 2 0 0 1-2-2z" fill="${WL}"/>
    <path d="M30 22h17v20c0 3 3 4 6 5 3 1 4 3 4 6v2H32a2 2 0 0 1-2-2z" fill="${W}"/>
    <rect x="8" y="16" width="21" height="9" rx="4.5" fill="${C}"/><rect x="28" y="16" width="21" height="9" rx="4.5" fill="${C}"/>
    <path d="M13 29v18h20M33 29v18h20" ${ST}/>
    <rect x="10" y="53" width="27" height="3" rx="1.5" fill="${K}" opacity=".5"/><rect x="30" y="53" width="27" height="3" rx="1.5" fill="${K}" opacity=".5"/>`,
  scarf: `
    <path d="M14 12c10 6 26 6 36 0v9c-10 6-26 6-36 0z" fill="${R}"/>
    <path d="M36 18h10v32H36z" fill="${R}"/>
    <path d="M36 26h10M36 34h10M36 42h10" stroke="${C}" stroke-width="2.5"/>
    <path d="M37 50v6M40 50v6M43 50v6M46 50v5" stroke="${R}" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M17 17c9 4.5 21 4.5 30 0" ${ST}/>`,
  headphones: `
    <path d="M14 38v-6a18 18 0 0 1 36 0v6" fill="none" stroke="${C2}" stroke-width="5" stroke-linecap="round"/>
    <path d="M14 38v-6a18 18 0 0 1 36 0v6" fill="none" stroke="${W}" stroke-width="1.2" stroke-dasharray="2 2"/>
    <rect x="8" y="34" width="13" height="19" rx="6" fill="${C}"/><rect x="43" y="34" width="13" height="19" rx="6" fill="${C}"/>
    <rect x="11.5" y="38" width="6" height="11" rx="3" fill="${G}"/><rect x="46.5" y="38" width="6" height="11" rx="3" fill="${G}"/>`,
  chocolate: `
    <rect x="7" y="22" width="50" height="26" rx="5" fill="${G}"/>
    <rect x="10.5" y="25.5" width="43" height="19" rx="3" ${ST}/>
    <g fill="${W}"><circle cx="17" cy="31" r="4"/><circle cx="27" cy="31" r="4"/><circle cx="37" cy="31" r="4"/><circle cx="47" cy="31" r="4"/>
    <circle cx="17" cy="40" r="4"/><circle cx="27" cy="40" r="4"/><circle cx="37" cy="40" r="4"/><circle cx="47" cy="40" r="4"/></g>
    <g fill="${C}"><circle cx="16" cy="29.5" r="1"/><circle cx="36" cy="38.5" r="1"/></g>
    <path d="M25 22h6v26h-6z" fill="${R}" opacity=".9"/>`,
  book: `
    <rect x="16" y="10" width="34" height="45" rx="3" fill="${C}"/>
    <rect x="14" y="9" width="33" height="45" rx="3" fill="${R}"/>
    <rect x="14" y="9" width="5" height="45" rx="2" fill="${RD}"/>
    <rect x="23" y="17" width="19" height="12" rx="1.5" fill="${C}"/>
    <path d="M27 21.5h11M27 25h7" stroke="${W}" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M32.5 35l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="${Y}"/>
    <path d="M22 50h21" ${ST}/>`,
  flowers: `
    <path d="M32 33l-4 24M32 33l4 24M32 33v24" stroke="${G}" stroke-width="2"/>
    <path d="M18 34h28l-9 23h-10z" fill="${C2}"/>
    <path d="M21 37h22" ${ST} stroke="${W}"/>
    <path d="M28 48l4-4 4 4" fill="none" stroke="${R}" stroke-width="2"/>
    <circle cx="24" cy="24" r="7" fill="${R}"/><circle cx="24" cy="24" r="2.5" fill="${Y}"/>
    <circle cx="40" cy="22" r="7" fill="${P}"/><circle cx="40" cy="22" r="2.5" fill="${C}"/>
    <circle cx="32" cy="14" r="6" fill="${Y}"/><circle cx="32" cy="14" r="2.2" fill="${W}"/>
    <path d="M17 30c3-2 5-1 6 1M47 30c-3-2-5-1-6 1" fill="${GL}" stroke="${GL}" stroke-width="3" stroke-linecap="round"/>`,
  // ----- Soft & Cozy -----
  teaset: `
    <path d="M46 30c6-1 9 3 7 8-1.5 4-6 6-10 6" fill="none" stroke="${GL}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M14 32l-7-5c-2-1-3 1-2 2l6 8" fill="${GL}"/>
    <ellipse cx="29" cy="40" rx="18" ry="15" fill="${GL}"/>
    <path d="M14 40c5 3 25 3 30 0" ${ST}/>
    <ellipse cx="29" cy="26" rx="11" ry="3.5" fill="${C}"/>
    <circle cx="29" cy="21.5" r="3" fill="${R}"/>
    <circle cx="23" cy="44" r="2.2" fill="${C}"/><circle cx="29" cy="46" r="2.2" fill="${P}"/><circle cx="35" cy="44" r="2.2" fill="${C}"/>
    <rect x="44" y="50" width="14" height="8" rx="2" fill="${C}"/>
    <path d="M51 50v-7" stroke="${K}" stroke-width="1"/><rect x="48" y="40" width="6" height="5" rx="1" fill="${Y}"/>`,
  slippers: `
    <path d="M8 40c0-9 6-16 13-16s11 7 11 16v8c0 4-3 6-7 6H15c-4 0-7-2-7-6z" fill="${P}"/>
    <path d="M32 40c0-9 6-16 13-16s11 7 11 16v8c0 4-3 6-7 6H39c-4 0-7-2-7-6z" fill="${P}"/>
    <path d="M9 38c3-6 20-6 22 0v4c-5-3-17-3-22 0zM33 38c3-6 20-6 22 0v4c-5-3-17-3-22 0z" fill="${C}"/>
    <circle cx="20" cy="31" r="4" fill="#fff"/><circle cx="44" cy="31" r="4" fill="#fff"/>
    <path d="M11 50h18M35 50h18" ${ST}/>
    <circle cx="16" cy="29" r="2.2" fill="${C}"/><circle cx="24" cy="29" r="2.2" fill="${C}"/><circle cx="40" cy="29" r="2.2" fill="${C}"/><circle cx="48" cy="29" r="2.2" fill="${C}"/>`,

  // ----- Sweet & Cute -----
  bunny: `
    <ellipse cx="24" cy="15" rx="5" ry="12" fill="${C}" transform="rotate(-12 24 15)"/>
    <ellipse cx="40" cy="15" rx="5" ry="12" fill="${C}" transform="rotate(12 40 15)"/>
    <ellipse cx="24" cy="16" rx="2.2" ry="8" fill="${P}" transform="rotate(-12 24 16)"/>
    <ellipse cx="40" cy="16" rx="2.2" ry="8" fill="${P}" transform="rotate(12 40 16)"/>
    <ellipse cx="32" cy="48" rx="14" ry="11" fill="${C}"/>
    <circle cx="32" cy="31" r="12" fill="${C}"/>
    <circle cx="27.5" cy="30" r="1.6" fill="${K}"/><circle cx="36.5" cy="30" r="1.6" fill="${K}"/>
    <ellipse cx="24.5" cy="34" rx="2.2" ry="1.3" fill="${P}"/><ellipse cx="39.5" cy="34" rx="2.2" ry="1.3" fill="${P}"/>
    <path d="M30.5 33.5l1.5 1.3 1.5-1.3" fill="none" stroke="${K}" stroke-width="1.1" stroke-linecap="round"/>
    <path d="M24 41l8 3 8-3-2 5-6-1-6 1z" fill="${R}"/>
    <ellipse cx="32" cy="50" rx="7" ry="5.5" fill="none" stroke="${C2}" stroke-width="1.2" stroke-dasharray="2 2"/>`,
  catmug: `
    <path d="M44 30h4a7 7 0 0 1 0 14h-4" fill="none" stroke="${C}" stroke-width="4.5"/>
    <path d="M14 22l4-8 5 7M37 21l5-7 4 8" fill="${C}"/>
    <path d="M17 19l1.5-3 2 2.6M40 18.5l2-2.6 1.4 3" fill="${P}"/>
    <rect x="13" y="20" width="34" height="35" rx="8" fill="${C}"/>
    <path d="M16.5 24h27v24a4.5 4.5 0 0 1-4.5 4.5H21a4.5 4.5 0 0 1-4.5-4.5z" fill="none" stroke="${C2}" stroke-width="1.3" stroke-dasharray="2.2 2"/>
    <path d="M22 34c1.5-2 3.5-2 5 0M33 34c1.5-2 3.5-2 5 0" fill="none" stroke="${K}" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M28.5 38l1.5 1.3 1.5-1.3" fill="none" stroke="${K}" stroke-width="1.2" stroke-linecap="round"/>
    <ellipse cx="22" cy="40" rx="2.4" ry="1.4" fill="${P}"/><ellipse cx="38" cy="40" rx="2.4" ry="1.4" fill="${P}"/>
    <path d="M14 38l-6-1M14 41l-6 1M46 38l6-1" stroke="${C2}" stroke-width="1" stroke-linecap="round"/>`,
  bow: `
    <path d="M32 30c-6-9-20-12-22-4s10 12 22 4z" fill="${R}"/>
    <path d="M32 30c6-9 20-12 22-4s-10 12-22 4z" fill="${R}"/>
    <path d="M14 27c2-3 9-1 15 3M50 27c-2-3-9-1-15 3" ${ST}/>
    <path d="M29 32l-7 14 5-2 2 5 5-15zM35 32l7 14-5-2-2 5-5-15z" fill="${RD}"/>
    <rect x="28" y="25" width="8" height="10" rx="3" fill="${RD}"/>
    <circle cx="32" cy="30" r="1.6" fill="${Y}"/>
    <path d="M22 54c2-3 6-3 8 0" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round"/>
    <path d="M34 54c2-3 6-3 8 0" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round"/>`,
  charm: `
    <circle cx="32" cy="9" r="5" fill="none" stroke="${Y}" stroke-width="2.5"/>
    <path d="M32 14v6" stroke="${Y}" stroke-width="2"/>
    <circle cx="32" cy="22" r="2" fill="${Y}"/>
    <path d="M32 26l7 9-7 9-7-9z" fill="${P}"/>
    <circle cx="32" cy="44" r="10" fill="${C}"/>
    <path d="M26 37l-2-5 5 3M38 37l2-5-5 3" fill="${C}"/>
    <circle cx="28.5" cy="44" r="1.4" fill="${K}"/><circle cx="35.5" cy="44" r="1.4" fill="${K}"/>
    <ellipse cx="32" cy="47.5" rx="1.4" ry="1" fill="${R}"/>
    <path d="M23 47h-5M41 47h5" stroke="${C2}" stroke-width="1"/>
    <path d="M22 56c4-2 16-2 20 0" fill="none" stroke="${P}" stroke-width="1.3" stroke-dasharray="2.2 2" stroke-linecap="round"/>
    <path d="M14 30l2 2M50 30l-2 2M12 40h3M52 40h-3" stroke="${Y}" stroke-width="1.6" stroke-linecap="round"/>`,
  stickers: `
    <rect x="12" y="8" width="40" height="49" rx="4" fill="${C}"/>
    <rect x="15.5" y="11.5" width="33" height="42" rx="2.5" fill="none" stroke="${C2}" stroke-width="1.3" stroke-dasharray="2.2 2"/>
    <path d="M24 15l2 4 4.4.6-3.2 3 .8 4.4-4-2.1-4 2.1.8-4.4-3.2-3 4.4-.6z" fill="${Y}"/>
    <path d="M41 17c0-2.6 4-2.6 4 0 0-2.6 4-2.6 4 0 0 3-4 5.5-4 5.5s-4-2.5-4-5.5z" fill="${R}" transform="translate(-5 0)"/>
    <circle cx="24" cy="36" r="5" fill="${GL}"/><path d="M24 31v-3" stroke="${G}" stroke-width="1.4"/>
    <path d="M36 30l5 9h-10z" fill="${G}"/><rect x="35" y="39" width="2" height="2.5" fill="${W}"/>
    <path d="M18 47c2-4 8-4 10 0z" fill="${P}"/><circle cx="21" cy="46" r=".8" fill="${K}"/>
    <path d="M38 44v8M34 48h8M35 45l6 6M41 45l-6 6" stroke="#9fbccc" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M52 50l-6 7h6z" fill="${C2}"/>`,
  macarons: `
    <rect x="9" y="38" width="46" height="18" rx="4" fill="${C}"/>
    <path d="M12.5 41.5h39v11h-39z" fill="none" stroke="${C2}" stroke-width="1.3" stroke-dasharray="2.2 2"/>
    <path d="M9 44h46" stroke="${R}" stroke-width="3"/>
    <g><ellipse cx="20" cy="22" rx="10" ry="5" fill="${P}"/><rect x="10" y="22" width="20" height="3" fill="${C}"/><ellipse cx="20" cy="26" rx="10" ry="4.5" fill="${P}"/></g>
    <g><ellipse cx="44" cy="22" rx="10" ry="5" fill="${GL}"/><rect x="34" y="22" width="20" height="3" fill="${C}"/><ellipse cx="44" cy="26" rx="10" ry="4.5" fill="${GL}"/></g>
    <g><ellipse cx="32" cy="32" rx="10" ry="5" fill="${Y}"/><rect x="22" y="32" width="20" height="3" fill="${W}"/><ellipse cx="32" cy="36" rx="10" ry="4.5" fill="${Y}"/></g>
    <path d="M14 20c3-2 7-2 9-1M38 20c3-2 7-2 9-1" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>`,

  // ----- On the Go -----
  briefcase: `
    <path d="M24 20v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5" fill="none" stroke="${W}" stroke-width="3.5"/>
    <rect x="8" y="20" width="48" height="34" rx="6" fill="${WL}"/>
    <rect x="11.5" y="23.5" width="41" height="27" rx="3.5" ${ST}/>
    <path d="M8 32c10 4 38 4 48 0" fill="none" stroke="${W}" stroke-width="2"/>
    <rect x="28" y="30" width="8" height="7" rx="1.5" fill="${Y}"/>
    <circle cx="32" cy="33.5" r="1.1" fill="${W}"/>
    <path d="M16 20v34M48 20v34" stroke="${W}" stroke-width="1.6" opacity=".7"/>`,
  thermos: `
    <rect x="20" y="8" width="24" height="9" rx="3" fill="${K}"/>
    <rect x="27" y="10" width="10" height="3" rx="1.5" fill="#5a4a40"/>
    <path d="M19 17h26l-2 37a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4z" fill="${G}"/>
    <path d="M20 27h24l-.8 15H20.8z" fill="${C}"/>
    <path d="M27 34.5c0-2 3-2 5 0 2-2 5-2 5 0" fill="none" stroke="${W}" stroke-width="1.4"/>
    <path d="M30 31c-1-1.5 1-2 0-3.5M34 31c-1-1.5 1-2 0-3.5" fill="none" stroke="${C2}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M23 47h18" ${ST}/>
    <path d="M23 20v6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/>`,
  planner: `
    <rect x="13" y="9" width="38" height="47" rx="4" fill="${G}"/>
    <rect x="16.5" y="12.5" width="31" height="40" rx="2.5" ${ST}/>
    <path d="M44 9h4v20l-2-2-2 2z" fill="${R}"/>
    <rect x="22" y="19" width="20" height="10" rx="1.5" fill="${C}"/>
    <path d="M25 23h14M25 26h9" stroke="${G}" stroke-width="1.2" stroke-linecap="round"/>
    <g fill="${C}" opacity=".8"><rect x="22" y="34" width="4" height="4" rx="1"/><rect x="28" y="34" width="4" height="4" rx="1"/><rect x="34" y="34" width="4" height="4" rx="1"/><rect x="22" y="40" width="4" height="4" rx="1"/><rect x="28" y="40" width="4" height="4" rx="1"/></g>
    <rect x="34" y="40" width="4" height="4" rx="1" fill="${Y}"/>
    <path d="M51 14v40" stroke="${C2}" stroke-width="2" stroke-dasharray="3 3"/>`,
  umbrella: `
    <path d="M8 32a24 22 0 0 1 48 0c-2.5-2.5-5.5-2.5-8 0-2.5-2.5-5.5-2.5-8 0-2.5-2.5-5.5-2.5-8 0-2.5-2.5-5.5-2.5-8 0-2.5-2.5-5.5-2.5-8 0-2.5-2.5-5.5-2.5-8 0z" fill="${R}"/>
    <path d="M24 32c0-10 3-18 8-22M40 32c0-10-3-18-8-22" fill="none" stroke="${RD}" stroke-width="1.4"/>
    <path d="M13 27a19 17 0 0 1 38 0" ${ST}/>
    <circle cx="32" cy="9" r="2" fill="${Y}"/>
    <path d="M32 32v18a5 5 0 0 1-10 0" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="16" cy="20" r="1.6" fill="${C}"/><circle cx="47" cy="22" r="1.6" fill="${C}"/><circle cx="32" cy="18" r="1.6" fill="${C}"/>`,
  watch: `
    <rect x="24" y="5" width="16" height="16" rx="3" fill="${W}"/>
    <rect x="24" y="43" width="16" height="16" rx="3" fill="${W}"/>
    <path d="M27 9v8M37 9v8M27 47v8M37 47v8" fill="none" stroke="${C2}" stroke-width="1.3" stroke-dasharray="2.2 2" stroke-linecap="round"/>
    <circle cx="32" cy="32" r="15" fill="${Y}"/>
    <circle cx="32" cy="32" r="12" fill="${C}"/>
    <g stroke="${K}" stroke-width="1.4" stroke-linecap="round"><path d="M32 22v2M32 40v2M22 32h2M40 32h2"/></g>
    <path d="M32 32V25M32 32l5 3" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="32" cy="32" r="1.6" fill="${R}"/>
    <rect x="47" y="30" width="3" height="4" rx="1" fill="${Y}"/>`,
  powerbank: `
    <rect x="16" y="10" width="32" height="46" rx="7" fill="${GL}"/>
    <rect x="19.5" y="13.5" width="25" height="39" rx="4.5" ${ST}/>
    <path d="M34 20l-8 14h6l-3 12 9-15h-6l3-11z" fill="${Y}"/>
    <g fill="${C}"><circle cx="26" cy="51" r="1.3"/><circle cx="30" cy="51" r="1.3"/><circle cx="34" cy="51" r="1.3"/><circle cx="38" cy="51" r="1.3" opacity=".4"/></g>
    <rect x="28" y="6" width="8" height="5" rx="1.5" fill="${K}"/>
    <path d="M32 6c0-4 8-3 12-1" fill="none" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>`,

  // ----- Dreamy & Artsy -----
  sketchbook: `
    <rect x="12" y="10" width="38" height="46" rx="3" fill="${C}"/>
    <rect x="12" y="10" width="38" height="46" rx="3" fill="none" stroke="${C2}" stroke-width="1.5"/>
    <g fill="none" stroke="${K}" stroke-width="1.5" stroke-linecap="round"><path d="M14 8v5M20 8v5M26 8v5M32 8v5M38 8v5M44 8v5"/></g>
    <path d="M18 42l7-11 5 7 4-5 8 9z" fill="${GL}"/>
    <circle cx="38" cy="24" r="4" fill="${Y}"/>
    <path d="M17 46h28" stroke="${C2}" stroke-width="1.3" stroke-dasharray="2.2 2"/>
    <path d="M46 26l9 22-2.5 4-1.5-4.5-9-22z" fill="${R}"/>
    <path d="M51.5 47.5l1.4 4.5" stroke="${K}" stroke-width="1.4"/>
    <path d="M43 23.5l3-1 1 2.5" fill="${C2}"/>`,
  paints: `
    <rect x="8" y="18" width="48" height="30" rx="5" fill="${K}"/>
    <rect x="11" y="21" width="42" height="24" rx="3" fill="${C}"/>
    <g><rect x="14" y="24" width="7" height="8" rx="2" fill="${R}"/><rect x="23" y="24" width="7" height="8" rx="2" fill="${Y}"/><rect x="32" y="24" width="7" height="8" rx="2" fill="${G}"/><rect x="41" y="24" width="7" height="8" rx="2" fill="#7f9bb3"/>
    <rect x="14" y="34" width="7" height="8" rx="2" fill="${P}"/><rect x="23" y="34" width="7" height="8" rx="2" fill="${W}"/><rect x="32" y="34" width="7" height="8" rx="2" fill="${GL}"/><rect x="41" y="34" width="7" height="8" rx="2" fill="#9b6fa0"/></g>
    <path d="M14 51l28 6" stroke="${WL}" stroke-width="3" stroke-linecap="round"/>
    <path d="M42 57l6 1.5c2 .5 3-1.5 1.5-3l-6-1.5z" fill="${K}"/>
    <path d="M10 14c4-2 8 2 12 0s8 2 12 0" fill="none" stroke="#7f9bb3" stroke-width="2" stroke-linecap="round" opacity=".7"/>`,
  pen: `
    <rect x="10" y="38" width="22" height="18" rx="3" fill="${C}"/>
    <path d="M13 44h16M13 48h12M13 52h14" stroke="${C2}" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M20 26c-5 4-6 10-2 12" fill="none" stroke="#4a6a8a" stroke-width="1.6" stroke-linecap="round"/>
    <g transform="rotate(40 40 30)">
      <rect x="35" y="4" width="10" height="30" rx="4" fill="${G}"/>
      <rect x="35" y="24" width="10" height="3" fill="${Y}"/>
      <path d="M45 8v14" stroke="${Y}" stroke-width="1.6"/>
      <path d="M36 34h8l-4 14z" fill="${Y}"/>
      <path d="M40 38v8" stroke="${K}" stroke-width=".9"/>
      <circle cx="40" cy="38" r="1" fill="${K}"/>
    </g>`,
  puzzle: `
    <rect x="9" y="16" width="46" height="36" rx="4" fill="${C}"/>
    <rect x="12.5" y="19.5" width="39" height="29" rx="2" fill="#a8c3cf"/>
    <path d="M12.5 40c8-6 14-6 20 0s14 3 19-1v9.5h-39z" fill="#fff"/>
    <path d="M28 36l6-12 6 12z" fill="${G}"/>
    <rect x="17" y="34" width="8" height="6" fill="${R}"/><path d="M16 34l5-4 5 4z" fill="${C}"/>
    <path d="M32 19.5v8c-2-1-4 1-2 3s4 0 2-.5v19M12.5 34h8c-1 2 1 4 3 2s0-4-.5-2h28.5" fill="none" stroke="${C}" stroke-width="1.3" opacity=".8"/>
    <path d="M44 50l6-2 3 5-2 5-6 1-3-4c2 0 3-2 2-3z" fill="${Y}"/>`,

  // ----- Little Luxuries -----
  earrings: `
    <ellipse cx="32" cy="50" rx="22" ry="6" fill="${R}"/>
    <path d="M14 48c6 3 30 3 36 0" ${ST}/>
    <g fill="none" stroke="${Y}" stroke-width="1.8"><path d="M22 10c-3 0-3 5 0 6v6"/><path d="M42 10c-3 0-3 5 0 6v6"/></g>
    <circle cx="22" cy="24" r="2" fill="${Y}"/><circle cx="42" cy="24" r="2" fill="${Y}"/>
    <circle cx="22" cy="34" r="8" fill="#f4eee4"/><circle cx="42" cy="34" r="8" fill="#f4eee4"/>
    <circle cx="22" cy="34" r="8" fill="none" stroke="${C2}" stroke-width="1"/><circle cx="42" cy="34" r="8" fill="none" stroke="${C2}" stroke-width="1"/>
    <circle cx="19" cy="31" r="2.4" fill="#fff"/><circle cx="39" cy="31" r="2.4" fill="#fff"/>
    <path d="M24 38a4 4 0 0 0 3-3M44 38a4 4 0 0 0 3-3" stroke="${P}" stroke-width="1.2" fill="none"/>`,
  lipstick: `
    <rect x="22" y="34" width="20" height="22" rx="3" fill="${K}"/>
    <rect x="22" y="34" width="20" height="6" fill="${Y}"/>
    <path d="M25 44v8" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".3"/>
    <path d="M25 48h14" fill="none" stroke="${Y}" stroke-width="1.3" stroke-dasharray="2.2 2" stroke-linecap="round"/>
    <rect x="25" y="24" width="14" height="11" fill="${Y}"/>
    <path d="M26 24V14c0-3 4-7 12-8v18z" fill="${R}"/>
    <path d="M29 22v-7" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".45"/>
    <path d="M46 16c0-2.4 3.6-2.4 3.6 0 0-2.4 3.6-2.4 3.6 0 0 2.8-3.6 5-3.6 5s-3.6-2.2-3.6-5z" fill="${P}"/>`,
  ring: `
    <path d="M12 30a20 8 0 0 1 40 0v-6c0-6-9-12-20-12s-20 6-20 12z" fill="${RD}"/>
    <rect x="12" y="30" width="40" height="22" rx="5" fill="${R}"/>
    <ellipse cx="32" cy="30" rx="20" ry="6" fill="#5b1918"/>
    <ellipse cx="32" cy="30" rx="15" ry="4" fill="${RD}"/>
    <path d="M15 48h34" ${ST}/>
    <circle cx="32" cy="26" r="7" fill="none" stroke="${Y}" stroke-width="2.6"/>
    <path d="M32 13l4 4-4 5-4-5z" fill="#dfeef2" stroke="#fff" stroke-width=".8"/>
    <path d="M24 12l-2-2M40 12l2-2M32 8v-3" stroke="${Y}" stroke-width="1.4" stroke-linecap="round"/>`,
  handcream: `
    <path d="M18 10h28l-3 34H21z" fill="${C}"/>
    <path d="M18 10h28" stroke="${C2}" stroke-width="3"/>
    <path d="M20.5 14h23" stroke="${C2}" stroke-width="1" stroke-dasharray="1.5 1.5"/>
    <rect x="22" y="22" width="20" height="14" rx="2" fill="${P}"/>
    <path d="M32 25c3 0 4 2 4 4-2 0-4-1-4-4zM32 25c-3 0-4 2-4 4 2 0 4-1 4-4z" fill="${G}"/>
    <path d="M27 33h10" stroke="${C}" stroke-width="1.2" stroke-linecap="round"/>
    <rect x="24" y="44" width="16" height="12" rx="3" fill="${P}"/>
    <path d="M27 48v5" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>`,

  // ----- Snow Adventurer -----
  mittens: `
    <path d="M10 22c0-8 5-12 10-12s9 4 9 10v6l3-3c2-2 5 0 4 2l-5 8v9H12V33c-1.5-4-2-7-2-11z" fill="${R}"/>
    <path d="M34 22c0-8 5-12 10-12s9 4 9 10v6l3-3c2-2 5 0 4 2l-5 8v9H36V33c-1.5-4-2-7-2-11z" fill="${G}" transform="translate(-2 4)"/>
    <rect x="11" y="42" width="20" height="9" rx="3" fill="${C}"/><rect x="33" y="46" width="20" height="9" rx="3" fill="${C}"/>
    <path d="M14 46h14M36 50h14" stroke="${C2}" stroke-width="1.4" stroke-dasharray="2 1.5"/>
    <path d="M16 22l2 2 2-2 2 2 2-2M40 26l2 2 2-2 2 2 2-2" fill="none" stroke="${C}" stroke-width="1.5"/>
    <path d="M21 51c3 5 9 6 13 4" fill="none" stroke="${C2}" stroke-width="1.5"/>`,
  skates: `
    <path d="M14 10h14v22c0 3 2 4 5 5l6 2c4 1 5 4 5 7v2H14z" fill="${C}"/>
    <path d="M17 14h8v19c0 4 3 6 6 7l5 2" fill="none" stroke="${C2}" stroke-width="1.3" stroke-dasharray="2.2 2" stroke-linecap="round"/>
    <g stroke="${R}" stroke-width="1.8" stroke-linecap="round"><path d="M20 16h7M20 21h7M20 26h7"/></g>
    <rect x="12" y="8" width="18" height="5" rx="2" fill="${R}"/>
    <path d="M19 48v6M38 48v6" stroke="#a7b0b5" stroke-width="2.2"/>
    <path d="M10 56h36c4 0 6-2 6-4" fill="none" stroke="#a7b0b5" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="44" cy="17" r="3" fill="#fff"/><circle cx="50" cy="23" r="2" fill="#fff"/><circle cx="52" cy="13" r="1.5" fill="#fff"/>`,
  skis: `
    <path d="M18 6c3 0 4 2 4 5v40c0 4-2 7-4 7s-4-3-4-7V11c0-3 1-5 4-5z" fill="${R}" transform="rotate(-10 18 32)"/>
    <path d="M32 6c3 0 4 2 4 5v40c0 4-2 7-4 7s-4-3-4-7V11c0-3 1-5 4-5z" fill="${G}" transform="rotate(-10 32 32)"/>
    <path d="M18 12v34M32 12v34" ${ST} transform="rotate(-10 25 32)"/>
    <rect x="13" y="30" width="10" height="6" rx="1.5" fill="${K}" transform="rotate(-10 18 32)"/>
    <rect x="27" y="30" width="10" height="6" rx="1.5" fill="${K}" transform="rotate(-10 32 32)"/>
    <path d="M47 8v48M54 10v46" stroke="${C2}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="47" cy="49" r="3.5" fill="none" stroke="${Y}" stroke-width="1.8"/><circle cx="54" cy="49" r="3.5" fill="none" stroke="${Y}" stroke-width="1.8"/>
    <rect x="45" y="6" width="4" height="8" rx="1.5" fill="${K}"/><rect x="52" y="8" width="4" height="8" rx="1.5" fill="${K}"/>`,
  lantern: `
    <path d="M24 12a8 6 0 0 1 16 0" fill="none" stroke="${K}" stroke-width="2.2"/>
    <path d="M20 16h24l-3 6H23z" fill="${G}"/>
    <rect x="22" y="22" width="20" height="24" rx="3" fill="#f6dfa0"/>
    <circle cx="32" cy="34" r="9" fill="${Y}" opacity=".55"/>
    <path d="M32 28c3 4 3.5 6 1.5 8-.8.8-2.2.8-3 0-2-2-1.5-4 1.5-8z" fill="${R}"/>
    <path d="M22 22v24M42 22v24M32 22v4M32 42v4" stroke="${G}" stroke-width="2"/>
    <path d="M18 46h28l-2 8H20z" fill="${G}"/>
    <path d="M21 50h22" ${ST}/>
    <path d="M10 30l4 1M54 30l-4 1M12 20l4 3M52 20l-4 3" stroke="${Y}" stroke-width="1.6" stroke-linecap="round"/>`,
  compass: `
    <rect x="29" y="5" width="6" height="6" rx="2" fill="${Y}"/>
    <circle cx="32" cy="35" r="22" fill="${Y}"/>
    <circle cx="32" cy="35" r="18" fill="${C}"/>
    <circle cx="32" cy="35" r="15" fill="none" stroke="${C2}" stroke-width="1.3" stroke-dasharray="2.2 2"/>
    <path d="M32 19l5 16h-10z" fill="${R}"/><path d="M32 51l5-16h-10z" fill="${K}"/>
    <circle cx="32" cy="35" r="2.2" fill="${Y}"/>
    <text x="32" y="17.8" font-size="5" text-anchor="middle" font-family="serif" fill="${K}" font-weight="700">N</text>
    <path d="M20 26c2-3 4-5 7-6" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>`,
  backpack: `
    <path d="M24 14v-3a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" fill="none" stroke="${W}" stroke-width="3"/>
    <rect x="12" y="13" width="40" height="44" rx="10" fill="${G}"/>
    <path d="M12 26c0-8 8-13 20-13s20 5 20 13v6H12z" fill="#3d6650"/>
    <path d="M15 31c2-10 32-10 34 0" ${ST}/>
    <rect x="19" y="38" width="26" height="15" rx="4" fill="#3d6650"/>
    <rect x="22" y="41" width="20" height="9" rx="2" ${ST}/>
    <rect x="29" y="28" width="6" height="7" rx="1.5" fill="${Y}"/>
    <path d="M12 36H8v12a4 4 0 0 0 4 4M52 36h4v12a4 4 0 0 1-4 4" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`,
};

export function giftArt(id) {
  return svg(GIFT_ART[id] ?? '');
}

export const GIFT_IDS = Object.keys(GIFT_ART);

// ---------- the cottage roof (other shapes are further down) ----------
function cottageRoof(smoke) {
  return `
    <g class="chimney">
      <rect x="226" y="18" width="24" height="46" style="fill:var(--brick)"/>
      <rect x="221" y="12" width="34" height="10" rx="3" style="fill:var(--wall)"/>
      <path d="M229 34h18M229 46h18M237 22v12M233 34v12M243 46v12" stroke="rgba(0,0,0,.18)" stroke-width="1.4"/>
      ${smoke ? `<g class="smoke" fill="rgba(255,255,255,.55)"><circle cx="238" cy="4" r="5"/><circle cx="246" cy="-6" r="6"/><circle cx="240" cy="-18" r="7"/></g>` : ''}
    </g>
    <path d="M16 118L64 40h192l48 78z" style="fill:var(--roof)"/>
    <path d="M24 112L68 46h184l44 66" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path d="M60 44c8 7 16 7 24 0 8 7 16 7 24 0 8 7 16 7 24 0 8 7 16 7 24 0 8 7 16 7 24 0 8 7 16 7 24 0 8 7 16 7 24 0 8 7 16 7 24 0l2-8H58z" fill="#fbf6ec"/>
    <g class="windows">
      <path d="M86 100V82a14 14 0 0 1 28 0v18z" style="fill:var(--wall)"/>
      <path d="M90 100V83a10 10 0 0 1 20 0v17z" fill="#f6cf6b" class="glow"/>
      <path d="M100 73v27M90 88h20" stroke="var(--roof)" stroke-width="2.2" style="stroke:var(--roof)"/>
      <path d="M206 100V82a14 14 0 0 1 28 0v18z" style="fill:var(--wall)"/>
      <path d="M210 100V83a10 10 0 0 1 20 0v17z" fill="#f6cf6b" class="glow"/>
      <path d="M220 73v27M210 88h20" stroke-width="2.2" style="stroke:var(--roof)"/>
    </g>
    <g transform="translate(160 84)">
      <circle r="17" fill="none" stroke="#fbf6ec" stroke-width="1.6" opacity=".8"/>
      <path d="M0-12l3.2 8.8 8.8 3.2-8.8 3.2L0 12l-3.2-8.8L-12 0l8.8-3.2z" fill="#f6cf6b"/>
      <circle r="2.4" fill="#fbf6ec"/>
    </g>
    ${eaves()}
  `;
}

// ---------- the other house shapes ----------
// All roofs share one viewBox so the slot grid below them lines up the same way.
// They use CSS variables from the theme (--roof, --wall, --accent) so they recolor with the house,
// and --face: the wall color of this shape (gingerbread and log walls aren't the theme's cream).

// The band where the roof meets the wall.
function eaves() {
  return `
    <path d="M10 116h300v8H10z" style="fill:var(--face, var(--wall))"/>
    <path d="M10 124h300" stroke="rgba(0,0,0,.15)" stroke-width="2"/>`;
}

function archWindow(x, y, frame = 'var(--wall)', bars = 'var(--roof)') {
  return `
    <path d="M${x - 14} ${y + 28}V${y + 10}a14 14 0 0 1 28 0v18z" style="fill:${frame}"/>
    <path d="M${x - 10} ${y + 28}V${y + 11}a10 10 0 0 1 20 0v17z" fill="#f6cf6b" class="glow"/>
    <path d="M${x} ${y + 1}v27M${x - 10} ${y + 16}h20" stroke-width="2.2" style="stroke:${bars}"/>`;
}

function smokePuffs(x, y) {
  return `<g class="smoke" fill="rgba(255,255,255,.55)"><circle cx="${x}" cy="${y}" r="5"/><circle cx="${x + 8}" cy="${y - 10}" r="6"/><circle cx="${x + 2}" cy="${y - 22}" r="7"/></g>`;
}

function castleRoof() {
  const merlons = [72, 98, 124, 150, 176, 202, 228].map((x) => `
    <rect x="${x}" y="36" width="18" height="16" style="fill:var(--wall)"/>
    <rect x="${x - 1}" y="33" width="20" height="5" rx="2.5" fill="#fbf6ec"/>`).join('');
  const tower = (x, dir) => `
    <rect x="${x}" y="40" width="54" height="80" style="fill:var(--wall)"/>
    <path d="M${x} 60h54M${x} 80h54M${x} 100h54M${x + 18} 40v20M${x + 36} 60v20M${x + 18} 80v20M${x + 36} 100v16"
      stroke="rgba(0,0,0,.1)" stroke-width="1.4"/>
    <path d="M${x - 8} 44L${x + 27} -8L${x + 62} 44z" style="fill:var(--roof)"/>
    <path d="M${x - 1} 40L${x + 27} -1L${x + 55} 40" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path d="M${x + 19} 4L${x + 27} -8L${x + 35} 4c-3 3-5 1-8 3s-5 0-8-3z" fill="#fbf6ec"/>
    <line x1="${x + 27}" y1="-8" x2="${x + 27}" y2="-24" stroke="${K}" stroke-width="1.6"/>
    <path d="M${x + 27} -24l${dir * 16} 5l${-dir * 16} 5z" style="fill:var(--accent)"/>
    ${archWindow(x + 27, 58, 'rgba(0,0,0,.14)')}`;
  return `
    <rect x="68" y="50" width="184" height="70" style="fill:var(--wall)"/>
    <path d="M68 70h184M68 90h184M90 50v20M130 50v20M170 50v20M210 50v20M110 70v20M150 70v20M190 70v20M230 70v20M90 90v26M130 90v26M190 90v26M230 90v26"
      stroke="rgba(0,0,0,.08)" stroke-width="1.4"/>
    ${merlons}
    <path d="M76 56c14 10 28 10 42 0s28-10 42 0 28 10 42 0 28-10 42 0" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round"/>
    <g fill="${R}"><circle cx="97" cy="62" r="2.6"/><circle cx="139" cy="51" r="2.6"/><circle cx="181" cy="62" r="2.6"/><circle cx="223" cy="51" r="2.6"/></g>
    ${archWindow(108, 70, 'rgba(0,0,0,.14)')}
    ${archWindow(212, 70, 'rgba(0,0,0,.14)')}
    <g transform="translate(160 90)">
      <circle r="17" style="fill:var(--roof)"/>
      <circle r="17" fill="none" stroke="#fbf6ec" stroke-width="1.4" stroke-dasharray="3 3"/>
      <path d="M0-11l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#f6cf6b"/>
    </g>
    ${tower(14, -1)}
    ${tower(252, 1)}
    ${eaves()}`;
}

function gingerbreadRoof(smoke) {
  const stripes = Array.from({ length: 6 }, (_, i) =>
    `<rect x="226" y="${16 + i * 8}" width="24" height="8" fill="${i % 2 ? '#fff' : R}"/>`).join('');
  const gumdrops = [74, 98, 122, 146, 170, 194, 218, 242].map((x, i) =>
    `<path d="M${x - 8} 41a8 9 0 0 1 16 0z" fill="${[R, '#5f8f5a', Y, P][i % 4]}"/><circle cx="${x - 2}" cy="36" r="1.2" fill="#fff" opacity=".8"/>`).join('');
  const dots = [[84, 74, R], [124, 60, Y], [150, 104, '#5f8f5a'], [196, 58, R], [244, 76, Y], [64, 104, '#5f8f5a'], [262, 102, R], [182, 106, Y]]
    .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/><circle cx="${x - 1.2}" cy="${y - 1.2}" r="1.2" fill="#fff" opacity=".7"/>`).join('');
  const icing = Array.from({ length: 18 }, (_, i) => {
    const x = 24 + i * 16;
    const drip = i % 3 === 1 ? `<rect x="${x - 2.5}" y="112" width="5" height="${9 + (i % 2) * 5}" rx="2.5" fill="#fff"/>` : '';
    return `<circle cx="${x}" cy="113" r="8" fill="#fff"/>${drip}`;
  }).join('');
  const wedges = Array.from({ length: 6 }, (_, k) => {
    const a = (k * 60 * Math.PI) / 180;
    const b = ((k * 60 + 30) * Math.PI) / 180;
    const p = (t) => `${(15 * Math.cos(t)).toFixed(2)} ${(15 * Math.sin(t)).toFixed(2)}`;
    return `<path d="M0 0L${p(a)}A15 15 0 0 1 ${p(b)}z" fill="${R}"/>`;
  }).join('');
  return `
    <g class="chimney">
      ${stripes}
      <rect x="221" y="10" width="34" height="10" rx="5" fill="#fff"/>
      ${smoke ? smokePuffs(238, 2) : ''}
    </g>
    <path d="M16 118L64 40h192l48 78z" style="fill:var(--roof)"/>
    <path d="M58 46c6 8 12 8 18 0 6 8 12 8 18 0 6 8 12 8 18 0 6 8 12 8 18 0 6 8 12 8 18 0 6 8 12 8 18 0 6 8 12 8 18 0 6 8 12 8 18 0 6 8 12 8 18 0 6 8 12 8 18 0 6 8 12 8 18 0l2-6H56z" fill="#fff"/>
    ${dots}
    ${gumdrops}
    ${archWindow(100, 70, '#fff', '#fff')}
    ${archWindow(220, 70, '#fff', '#fff')}
    <g transform="translate(160 84)">
      <circle r="17" fill="#fff"/>
      ${wedges}
      <circle r="15" fill="none" stroke="#fff" stroke-width="1"/>
      <circle r="3" fill="#fff"/>
    </g>
    ${eaves()}
    ${icing}`;
}

function cabinRoof(smoke) {
  const logs = [];
  for (let y = 42; y <= 112; y += 10) {
    const half = ((y - 30) * 90) / 88;
    logs.push(`M${(160 - half).toFixed(1)} ${y}H${(160 + half).toFixed(1)}`);
  }
  return `
    <g class="chimney">
      <rect x="228" y="4" width="26" height="74" fill="#9a948a"/>
      <g fill="#857f76"><rect x="231" y="10" width="10" height="7" rx="2"/><rect x="243" y="20" width="8" height="7" rx="2"/><rect x="232" y="30" width="9" height="7" rx="2"/><rect x="242" y="42" width="9" height="7" rx="2"/><rect x="231" y="52" width="10" height="7" rx="2"/></g>
      <rect x="224" y="0" width="34" height="8" rx="3" fill="#fbf6ec"/>
      ${smoke ? smokePuffs(240, -8) : ''}
    </g>
    <path d="M22 118L160 -14l138 132z" style="fill:var(--roof)"/>
    <path d="M38 112L160 -2l122 114" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path d="M22 118L160 -14l138 132" fill="none" stroke="#fbf6ec" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M70 118L160 30l90 88z" style="fill:var(--face, var(--wall))"/>
    <path d="${logs.join('')}" stroke="rgba(0,0,0,.28)" stroke-width="1.6"/>
    <g transform="translate(160 72)">
      <circle r="17" style="fill:var(--wall)"/>
      <circle r="13" fill="#f6cf6b" class="glow"/>
      <path d="M0-13v26M-13 0h26" stroke-width="2.2" style="stroke:var(--roof)"/>
    </g>
    <path d="M118 104c14 8 28 8 42 0s28-8 42 0" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round"/>
    <g fill="${R}"><circle cx="132" cy="108" r="2.6"/><circle cx="160" cy="104" r="2.6"/><circle cx="188" cy="108" r="2.6"/></g>
    ${eaves()}`;
}

const ROOFS = { cottage: cottageRoof, castle: castleRoof, gingerbread: gingerbreadRoof, cabin: cabinRoof };
export const SHAPE_IDS = Object.keys(ROOFS);

// The roof of a house, by shape id from src/catalog.js → SHAPES.
export function roofArt(shape = 'cottage', { smoke = true } = {}) {
  return svg((ROOFS[shape] ?? cottageRoof)(smoke), '0 -26 320 152');
}

// ---------- little guests (easter eggs) ----------
export function gnomeArt() {
  return svg(`
    <path d="M30 4C22 14 16 30 14 44h32C44 28 38 14 30 4z" fill="${R}"/>
    <path d="M17 36h26" ${ST}/>
    <circle cx="30" cy="4" r="3" fill="${C}"/>
    <rect x="12" y="42" width="36" height="7" rx="3.5" fill="${C}"/>
    <ellipse cx="30" cy="52" rx="7" ry="6" fill="${P}"/>
    <path d="M14 50c0 16 8 24 16 24s16-8 16-24c-4 4-9 6-16 6s-12-2-16-6z" fill="#fbf6ec"/>
    <path d="M18 60c3 3 7 4 12 4s9-1 12-4" fill="none" stroke="${C2}" stroke-width="1.4"/>
    <rect x="16" y="68" width="28" height="16" rx="6" fill="${G}"/>
    <rect x="18" y="82" width="7" height="14" rx="3" fill="${G}"/><rect x="35" y="82" width="7" height="14" rx="3" fill="${G}"/>
    <ellipse cx="21" cy="97" rx="6" ry="3.5" fill="${W}"/><ellipse cx="39" cy="97" rx="6" ry="3.5" fill="${W}"/>`, '0 0 60 102');
}

export function catArt() {
  return svg(`
    <path d="M52 58c10 0 14-8 10-14" fill="none" stroke="#e9dcc6" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="34" cy="48" rx="20" ry="14" fill="#e9dcc6"/>
    <circle cx="20" cy="30" r="13" fill="#e9dcc6"/>
    <path d="M10 22l1-13 8 8zM30 22l-1-13-8 8z" fill="#e9dcc6"/>
    <path d="M12.5 19l.5-6 4 4zM27.5 19l-.5-6-4 4z" fill="${P}"/>
    <path d="M14 30c1.5 1.5 3 1.5 4.5 0M21.5 30c1.5 1.5 3 1.5 4.5 0" fill="none" stroke="${K}" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M19 34l1 1 1-1" fill="none" stroke="${P}" stroke-width="1.5"/>
    <path d="M10 44c4 4 16 4 20 0" fill="none" stroke="${R}" stroke-width="3"/>
    <circle cx="20" cy="47" r="2.2" fill="${Y}"/>`, '0 0 70 64');
}

export function santaArt() {
  return svg(`
    <path d="M14 30c2-14 10-22 22-22 6 0 12 4 14 10l6 2-5 3c-1 2-2 4-4 7z" fill="${R}"/>
    <circle cx="57" cy="20" r="4" fill="#fbf6ec"/>
    <rect x="10" y="28" width="44" height="8" rx="4" fill="#fbf6ec"/>
    <circle cx="32" cy="44" r="12" fill="${P}"/>
    <circle cx="27" cy="42" r="1.6" fill="${K}"/><circle cx="37" cy="42" r="1.6" fill="${K}"/>
    <path d="M16 46c0 12 7 18 16 18s16-6 16-18c-3 3-6 4-9 3-2 3-5 3-7 3s-5 0-7-3c-3 1-6 0-9-3z" fill="#ffffff" stroke="${C2}" stroke-width="1.6"/>
    <circle cx="32" cy="48" r="2.5" fill="#d98778"/>`, '0 0 64 66');
}

export function envelopeArt() {
  return svg(`
    <rect x="6" y="14" width="52" height="38" rx="4" fill="${C2}"/>
    <path d="M6 18l26 20 26-20" fill="none" stroke="${W}" stroke-width="1.6"/>
    <circle cx="32" cy="38" r="6" fill="${R}"/>
    <path d="M29.5 37.5c0-1.4 2.5-1.4 2.5 0 0-1.4 2.5-1.4 2.5 0 0 1.4-2.5 3-2.5 3s-2.5-1.6-2.5-3z" fill="${C}"/>`);
}
