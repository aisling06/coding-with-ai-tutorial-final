// The door covers: little illustrated Christmas cards.
// Each card is cream paper + a frame (src/styles.css, colored by the chosen cover color) + one of
// these scenes, painted in one of two styles:
//   'color' → Watercolor: soft painted layers, wavy ricrac frame
//   'line'  → Ink & wash: brown ink outlines over pale washes, double dotted frame
// Brushy bits (wreath leaves, pine needles) are generated with a seeded random number generator,
// so a card looks the same every time. The paint/ink texture comes from the SVG filters
// #pc-wc and #pc-ink defined once in index.html.

const INK = '#4a3a2e';
const RED = '#b8322f';
const DRED = '#93261f';
const GOLD = '#d9a441';
const CREAM = '#f6eedd';
const SKIN = '#f1cdb4';
const BLUSH = '#e39b8f';
const GREENS = ['#4a6b3d', '#5e7d4a', '#7c9a5c', '#a3b77f'];

// Small, repeatable random numbers (mulberry32).
function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f1 = (n) => n.toFixed(1);

// Painting helpers that change with the style.
function tools(mode) {
  const ink = mode === 'line';
  return {
    ink,
    // a filled shape
    p: (fill, wash = 0.4) => (ink
      ? `fill="${fill}" fill-opacity="${wash}" stroke="${INK}" stroke-width=".8" stroke-linejoin="round" stroke-linecap="round"`
      : `fill="${fill}" fill-opacity=".93"`),
    // a line (legs, twigs, steam)
    s: (color, w = 1) => `fill="none" stroke="${ink ? INK : color}" stroke-width="${ink ? Math.max(0.6, w * 0.7) : w}" stroke-linecap="round" stroke-linejoin="round"`,
    // a detail that stays solid in both styles (eyes, highlights)
    d: (fill) => `fill="${fill}"`,
  };
}

// Tiny dots and four-point stars in the frame color, scattered near the edges.
function sprinkles(rand, n = 6) {
  const spots = [[10, 12], [70, 10], [8, 40], [72, 38], [12, 70], [69, 70], [40, 6], [26, 74], [56, 75]];
  let out = '';
  for (let i = 0; i < n; i++) {
    const [x, y] = spots[i % spots.length];
    const cx = x + (rand() - 0.5) * 4;
    const cy = y + (rand() - 0.5) * 4;
    if (i % 3 === 0) {
      const r = 2 + rand();
      out += `<path d="M${f1(cx)} ${f1(cy - r)}L${f1(cx + r * 0.3)} ${f1(cy - r * 0.3)}L${f1(cx + r)} ${f1(cy)}L${f1(cx + r * 0.3)} ${f1(cy + r * 0.3)}L${f1(cx)} ${f1(cy + r)}L${f1(cx - r * 0.3)} ${f1(cy + r * 0.3)}L${f1(cx - r)} ${f1(cy)}L${f1(cx - r * 0.3)} ${f1(cy - r * 0.3)}z" fill="currentColor" opacity=".85"/>`;
    } else {
      out += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(0.6 + rand() * 0.6)}" fill="currentColor" opacity=".7"/>`;
    }
  }
  return out;
}

const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="1.8" fill="#3a2e26" opacity=".09"/>`;

// ---------- the nine scenes (80 × 80) ----------
const SCENES = {
  wreath({ p, s, d, ink }, rand) {
    let leaves = '';
    if (ink) leaves += `<circle cx="40" cy="43" r="21" fill="none" stroke="${GREENS[3]}" stroke-width="10" opacity=".35"/>`;
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2 + rand() * 0.12;
      const r = 21 + (rand() - 0.5) * 9;
      const x = 40 + Math.cos(a) * r;
      const y = 43 + Math.sin(a) * r;
      const deg = (a * 180) / Math.PI + 90 + (rand() - 0.5) * 80;
      leaves += ink
        ? `<path d="M${f1(x - 2.6)} ${f1(y)}q2.6 -1.4 5.2 0" fill="none" stroke="${INK}" stroke-width=".45" transform="rotate(${f1(deg)} ${f1(x)} ${f1(y)})"/>`
        : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="3.3" ry="1.15" fill="${GREENS[Math.floor(rand() * 4)]}" opacity=".85" transform="rotate(${f1(deg)} ${f1(x)} ${f1(y)})"/>`;
    }
    let berries = '';
    for (let i = 0; i < 8; i++) {
      const a = rand() * Math.PI * 2;
      berries += `<circle cx="${f1(40 + Math.cos(a) * 21)}" cy="${f1(43 + Math.sin(a) * 21)}" r="1.3" ${p(RED, 0.7)}/>`;
    }
    return `${leaves}${berries}
      <circle cx="40" cy="41" r="7" fill="#f6cf6b" opacity=".22"/>
      <rect x="37.6" y="43" width="4.8" height="13" rx="1" ${p(CREAM, 0.6)}/>
      <path d="M40 34.5c2.2 3.2 2.6 5.2.2 7.3-2.6-2.1-2.4-4.1-.2-7.3z" ${p(GOLD, 0.8)}/>
      <path d="M40 22C33 13 23 14 25.5 21.5 27 26 35 25 40 22z" ${p(RED)}/>
      <path d="M40 22C47 13 57 14 54.5 21.5 53 26 45 25 40 22z" ${p(RED)}/>
      <path d="M39 23c-2 7-5 12-8.5 16l3 .6c3.5-4 5.6-9 7-15.6zM41 23c2 7 5 12 8.5 16l-3 .6c-3.5-4-5.6-9-7-15.6z" ${p(DRED)}/>
      <ellipse cx="40" cy="22.3" rx="3.2" ry="2.7" ${p(DRED)}/>
      <path d="M29 19c3-2 6-1.5 8.5 1.5M51 19c-3-2-6-1.5-8.5 1.5" ${s('#e7867c', 0.7)} opacity=".8"/>
      ${sprinkles(rand, 5)}`;
  },

  goose({ p, s, d }, rand) {
    return `${shadow(40, 71, 17)}
      <path d="M37.5 57.5L35.5 68.5M45 57L47.5 67.5" ${s('#d98a3a', 1.6)}/>
      <path d="M35.5 68.5l-4.5 2h7.5zM47.5 67.5l-3.5 2.5h7.5z" ${p('#d98a3a', 0.6)}/>
      <path d="M19 49L10.5 43.5 13.5 49 9.5 51.5 18.5 53.5z" ${p('#ddd5c7')}/>
      <path d="M18 50C16 41 26 35 38 37c8 1 12-4 12-12 0-8 3-13 8-13s7 4 5 7c-3 3-5 8-4 15 2 12-4 23-17 24-11 1-21-1-24-8z" ${p('#efe9de', 0.25)}/>
      <path d="M22 52c6 4 18 5 28 1" ${s('#cfc6b6', 1.4)} opacity=".7"/>
      <path d="M26 46c4-6 16-6 24-1-4 6-14 9-22 7-2-1-3-4-2-6z" ${p('#ddd4c4', 0.35)}/>
      <path d="M31 48c5-2 11-2 16-1M30 51c5-2 11-2 15-1" ${s('#bfb4a2', 0.7)}/>
      <path d="M62 15.5l8 2-8 2z" ${p('#d98a3a', 0.7)}/>
      <circle cx="59" cy="15.2" r=".95" ${d(INK)}/>
      <path d="M50.5 26c3.5 2 6.5 2 9.5 0l-.4 3.5c-2.6 1.5-5.6 1.5-9 .1z" ${p(RED)}/>
      <path d="M52 29.5c-5-3-7.5 2-3 3zM52 29.5c-1 5-5 6-4 2z" ${p(RED)}/>
      <path d="M52 30.5l-4.5 8 2.2.2 3.3-7.4zM53 30.5l1 9 2-1-2-8z" ${p(DRED)}/>
      ${sprinkles(rand, 6)}`;
  },

  tree({ p, s, ink }, rand) {
    let needles = '';
    for (let y = 15; y <= 62; y += 1.25) {
      const w = (y - 12) * 0.37 + 1;
      const count = 2 + Math.floor(w / 2.6);
      for (let k = 0; k < count; k++) {
        const x = 40 + (rand() * 2 - 1) * w;
        const dir = x < 40 ? -1 : 1;
        const len = 3 + rand() * 4;
        const x2 = x + dir * len * 0.9;
        const y2 = y + len * 0.45 + rand() * 1.5;
        needles += ink
          ? `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${INK}" stroke-width=".42" stroke-linecap="round"/>`
          : `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${GREENS[Math.floor(rand() * 4)]}" stroke-width="1.15" stroke-linecap="round" opacity=".85"/>`;
      }
    }
    const wash = ink ? `<path d="M40 13L58 62H22z" fill="${GREENS[3]}" opacity=".35"/>` : '';
    const balls = [[35, 36, RED], [45, 30, GOLD], [32, 50, GOLD], [47, 46, RED], [40, 56, RED], [51, 57, GOLD], [38, 24, RED]]
      .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="1.5" ${p(c, 0.8)}/>`).join('');
    return `${shadow(40, 77, 13)}${wash}${needles}
      <path d="M31 39q9 6 18-2M28 51q12 6 25-2" fill="none" stroke="${GOLD}" stroke-width=".7" stroke-dasharray="1 1.4"/>
      ${balls}
      <path d="M40 6.5l1.6 3.4 3.7.5-2.7 2.6.7 3.7-3.3-1.8-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z" ${p(GOLD, 0.8)}/>
      <rect x="38.5" y="61" width="3" height="5" ${p('#7a5a3f')}/>
      <path d="M31 66h18l-2 11H33z" ${p(RED)}/>
      <rect x="30" y="64.5" width="20" height="3.2" rx="1" ${p(DRED)}/>
      <path d="M33.5 71l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" fill="none" stroke="${CREAM}" stroke-width=".9"/>
      ${sprinkles(rand, 6)}`;
  },

  nutcracker({ p, s, d }, rand) {
    const G = '#3f5a3a';
    return `${shadow(40, 74, 12)}
      <path d="M33 9l1.5-4 2 4 2-4.5 2 4.5 2-4.5 2 4.5 1.5-4 1 4z" ${p(GOLD, 0.7)}/>
      <path d="M32 22l1-13h14l1 13z" ${p(G)}/>
      <rect x="32" y="19" width="16" height="3" ${p(GOLD, 0.7)}/>
      <rect x="33" y="22" width="14" height="11" rx="3" ${p(SKIN, 0.5)}/>
      <circle cx="35.6" cy="28" r="1.6" fill="${BLUSH}" opacity=".7"/><circle cx="44.4" cy="28" r="1.6" fill="${BLUSH}" opacity=".7"/>
      <circle cx="37.3" cy="26" r=".7" ${d(INK)}/><circle cx="42.7" cy="26" r=".7" ${d(INK)}/>
      <path d="M35 32c1 4.5 9 4.5 10 0z" ${p('#fbf7ee', 0.3)}/>
      <path d="M35 30.2c2-1.5 4-1.5 5 0 1-1.5 3-1.5 5 0-2 2-4 1.6-5 .5-1 1.1-3 1.5-5-.5z" ${p('#fbf7ee', 0.3)}/>
      <path d="M30 35c-2 4-2 9-1 13h3c0-4 0-8 1-12zM50 35c2 4 2 9 1 13h-3c0-4 0-8-1-12z" ${p(G)}/>
      <path d="M31 34h18l1 15H30z" ${p(G)}/>
      <ellipse cx="31" cy="35" rx="3.3" ry="2" ${p(GOLD, 0.7)}/><ellipse cx="49" cy="35" rx="3.3" ry="2" ${p(GOLD, 0.7)}/>
      <path d="M36 37.5h8M36 41h8M36 44.5h8" ${s(GOLD, 0.8)}/>
      <circle cx="30.5" cy="49.5" r="1.6" ${p(SKIN, 0.5)}/><circle cx="49.5" cy="49.5" r="1.6" ${p(SKIN, 0.5)}/>
      <rect x="33" y="50.5" width="6" height="15" ${p('#a8392f')}/><rect x="41" y="50.5" width="6" height="15" ${p('#a8392f')}/>
      <path d="M36 51.5v13M44 51.5v13" ${s(GOLD, 0.6)}/>
      <rect x="30.5" y="48" width="19" height="2.8" ${p(GOLD, 0.7)}/>
      <rect x="32.3" y="64" width="7.2" height="8.5" rx="1.6" ${p('#2f2a26', 0.55)}/><rect x="40.5" y="64" width="7.2" height="8.5" rx="1.6" ${p('#2f2a26', 0.55)}/>
      ${sprinkles(rand, 6)}`;
  },

  ballerina({ p, s, d }, rand) {
    let dots = '';
    for (let i = 0; i < 9; i++) dots += `<circle cx="${f1(30 + rand() * 20)}" cy="${f1(35.5 + rand() * 3)}" r=".5" fill="${GOLD}"/>`;
    return `${shadow(41, 72, 8)}
      <path d="M36.5 27C31 22 28 17 27 10.5M43.5 27C49 22 52 17 53 10.5" ${s('#e3b598', 1.6)}/>
      <path d="M38.5 39L34 50 40.5 56" ${s('#e3b598', 1.8)}/>
      <path d="M41 39l.5 19-.5 8" ${s('#e3b598', 1.8)}/>
      <path d="M40.1 66l.9 3.2.9-3.2z" ${p('#e7a99c', 0.7)}/>
      <rect x="39" y="23.5" width="2" height="3" ${p(SKIN, 0.5)}/>
      <circle cx="40" cy="19.6" r="4.4" ${p(SKIN, 0.5)}/>
      <circle cx="40" cy="14.4" r="2.2" ${p('#7a4b33')}/>
      <path d="M35.7 19.2c0-4.4 8.6-4.4 8.6 0-1.6-1.8-7-1.8-8.6 0z" ${p('#7a4b33')}/>
      <circle cx="38" cy="21.2" r="1" fill="${BLUSH}" opacity=".7"/><circle cx="42" cy="21.2" r="1" fill="${BLUSH}" opacity=".7"/>
      <path d="M36.5 26.5h7l-.8 9.5h-5.4z" ${p('#b0452f')}/>
      <path d="M26.5 38.2c3-5.5 24-5.5 27 0-3 2-6 .4-8 1.8-3-1.6-7-1.6-10 0-2-1.4-5 .2-9-1.8z" ${p('#c0603f')}/>
      <path d="M29 36.5c3-3.5 19-3.5 22 0-3 1.4-5.6.3-7.4 1.3-2.6-1.2-5.6-1.2-8 0-2-1-4.6 0-6.6-1.3z" ${p('#e09a7b', 0.35)} opacity=".8"/>
      ${dots}
      ${sprinkles(rand, 7)}`;
  },

  cat({ p, s, d }, rand) {
    const fur = '#aaa39a';
    const stripe = '#7d766d';
    return `${shadow(40, 72, 21)}
      <rect x="14" y="31" width="30" height="6" rx="1.5" ${p(DRED)} transform="rotate(-18 29 34)"/>
      <path d="M58 45c6.5 2 6.5 12 1.5 16" ${s(fur, 3.6)}/>
      <path d="M61.5 49l2.2-.6M62.5 54l2.2.2" ${s(stripe, 0.9)}/>
      <ellipse cx="40" cy="37.5" rx="11" ry="9" ${p(fur, 0.45)}/>
      <path d="M31 33l.5-8.5 6 5.5zM49 33l-.5-8.5-6 5.5z" ${p(fur, 0.45)}/>
      <path d="M32.3 31.3l.3-4.4 3 2.8zM47.7 31.3l-.3-4.4-3 2.8z" fill="${BLUSH}" opacity=".7"/>
      <path d="M38 29.5l.6 3M40 29v3.3M42 29.5l-.6 3M30.5 37h2.6M47 37h2.6" ${s(stripe, 0.8)}/>
      <path d="M34.5 37q2 1.6 4 0M41.5 37q2 1.6 4 0" fill="none" stroke="${INK}" stroke-width=".8" stroke-linecap="round"/>
      <path d="M39.2 39.6h1.6l-.8 1z" fill="${BLUSH}"/>
      <path d="M40 40.6q-1 1.4-2.2 1M40 40.6q1 1.4 2.2 1M33 40.5l-5 .5M33 41.8l-4.6 1.6M47 40.5l5 .5M47 41.8l4.6 1.6" fill="none" stroke="${INK}" stroke-width=".4" stroke-linecap="round" opacity=".7"/>
      <rect x="20" y="42" width="40" height="27" rx="1.5" ${p(RED)}/>
      <ellipse cx="33" cy="42.6" rx="3.6" ry="2.3" ${p(fur, 0.45)}/><ellipse cx="47" cy="42.6" rx="3.6" ry="2.3" ${p(fur, 0.45)}/>
      <rect x="37" y="42" width="6" height="27" ${p(CREAM, 0.55)}/>
      <rect x="20" y="53" width="40" height="4.4" ${p(CREAM, 0.55)}/>
      <path d="M40 55c-6-5-10 1-4.5 2.4zM40 55c6-5 10 1 4.5 2.4z" ${p(CREAM, 0.55)}/>
      <circle cx="40" cy="55.2" r="1.7" ${p(GOLD, 0.7)}/>
      <text x="53" y="27" font-family="Georgia, serif" font-style="italic" font-size="5" fill="${INK}" opacity=".7">z</text>
      <text x="57" y="21" font-family="Georgia, serif" font-style="italic" font-size="4" fill="${INK}" opacity=".5">z</text>
      ${sprinkles(rand, 5)}`;
  },

  robin({ p, s, d }, rand) {
    let pine = '';
    for (let i = 0; i < 22; i++) {
      const t = 0.08 + rand() * 0.55;
      const x = 8 + t * 64;
      const y = 56 - t * 8 + (rand() - 0.5) * 2;
      const dx = (rand() - 0.3) * 7;
      pine += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + dx)}" y2="${f1(y + 3 + rand() * 4)}" ${s(GREENS[Math.floor(rand() * 4)], 1)} opacity=".85"/>`;
    }
    return `${pine}
      <path d="M8 56c16-4 36-2 64-10" ${s('#7a5a3f', 2.2)}/>
      <path d="M58 48c3-3 4-6 3-9" ${s('#7a5a3f', 1.2)}/>
      <path d="M60 50c4-5 10-5 12-3-2 1-2 3-1 5-4 1-8 1-11-2z" ${p('#4a6b3d')}/>
      <circle cx="62" cy="45" r="1.6" ${p(RED, 0.75)}/><circle cx="64.6" cy="44" r="1.6" ${p(RED, 0.75)}/><circle cx="63.2" cy="42.3" r="1.6" ${p(RED, 0.75)}/>
      <ellipse cx="20" cy="53" rx="5" ry="1.3" fill="#fff" opacity=".9"/><ellipse cx="50" cy="50.4" rx="4" ry="1.1" fill="#fff" opacity=".9"/>
      <path d="M40 53.5l-1 3.4M44 53l1 3.5" fill="none" stroke="${INK}" stroke-width=".8" stroke-linecap="round"/>
      <path d="M29 47l-11 5 3-5-4-1 11-3z" ${p('#5e4433')}/>
      <path d="M28 46c-2-10 6-18 16-16 8 1 12 8 10 15-2 7-14 11-22 8-3-1-3.5-4-4-7z" ${p('#8c6a4f')}/>
      <path d="M44 33c7 2 10 8 8 14-3 4-9 3-11-1-2-5-1-10 3-13z" ${p('#d2643a')}/>
      <path d="M41 47c3 5 9 4 11 0-2 6-10 9-16 6z" ${p('#efe3cf', 0.5)}/>
      <path d="M30 42c4-5 11-3 12 3-4 4-10 4-13 2z" ${p('#6e5240')}/>
      <path d="M32 44.5c2.5-1 5.5-1 8 .3M31.5 46.5c2.5-.6 5-.4 7 .4" ${s('#4e3a2c', 0.6)}/>
      <circle cx="47" cy="34.6" r="1.05" fill="${INK}"/><circle cx="47.35" cy="34.25" r=".3" fill="#fff"/>
      <path d="M53.3 35.2l5 1-5 1.6z" ${p('#3a2e26', 0.7)}/>
      ${sprinkles(rand, 6)}`;
  },

  cocoa({ p, s, d }, rand) {
    const ginger = '#b9773f';
    return `${shadow(38, 68, 20)}
      <path d="M30 26c-3-4 3-6 0-10M38 25c-3-4 3-6 0-10" ${s('#c9bfae', 1.2)}/>
      <g transform="rotate(16 44 26)">
        <rect x="42.5" y="15" width="3" height="20" rx="1.4" ${p('#fbf7ee', 0.3)}/>
        <path d="M42.5 18l3-1.6M42.5 22l3-1.6M42.5 26l3-1.6M42.5 30l3-1.6" stroke="${RED}" stroke-width="1"/>
      </g>
      <path d="M50 40c8.5 0 8.5 13 0 13" ${s(CREAM, 4)}/>
      <path d="M22 34h28v23c0 5-4 8.5-9 8.5H31c-5 0-9-3.5-9-8.5z" ${p(CREAM, 0.5)}/>
      <rect x="22" y="42" width="28" height="7" ${p(RED)}/>
      <path d="M23 45.5l2-1.8 2 1.8 2-1.8 2 1.8 2-1.8 2 1.8 2-1.8 2 1.8 2-1.8 2 1.8 2-1.8 2 1.8" fill="none" stroke="${CREAM}" stroke-width=".8"/>
      <ellipse cx="36" cy="34.2" rx="14" ry="3" ${p('#7a4b33')}/>
      <rect x="29" y="30.5" width="5" height="4.2" rx="1.3" ${p('#fff', 0.2)} transform="rotate(-10 31.5 32.5)"/>
      <rect x="35.5" y="30" width="5" height="4.2" rx="1.3" ${p('#fff', 0.2)} transform="rotate(12 38 32)"/>
      <g transform="rotate(-12 17 57)">
        <circle cx="17" cy="47" r="4.3" ${p(ginger)}/>
        <path d="M13.6 51h6.8l4.3 2.8-1 2.2-3.3-1.5v3.8l2.8 5.8-2.2 1.2-3.3-5.2-3.3 5.2-2.2-1.2 2.8-5.8v-3.8l-3.3 1.5-1-2.2z" ${p(ginger)}/>
        <circle cx="15.5" cy="46.3" r=".55" fill="#fff"/><circle cx="18.5" cy="46.3" r=".55" fill="#fff"/>
        <path d="M15.4 48.4q1.6 1.2 3.2 0" fill="none" stroke="#fff" stroke-width=".55" stroke-linecap="round"/>
        <circle cx="17" cy="53.5" r=".6" fill="#fff"/><circle cx="17" cy="56" r=".6" fill="#fff"/>
        <path d="M22.4 53.4l.8 1.4M11.6 53.4l-.8 1.4M19.6 63.2l1.2-.7M14.4 63.2l-1.2-.7" stroke="#fff" stroke-width=".6" stroke-linecap="round"/>
        <path d="M15 51.3h4" stroke="${RED}" stroke-width="1.2"/>
      </g>
      ${sprinkles(rand, 6)}`;
  },

  sled({ p, s, d }, rand) {
    return `<ellipse cx="40" cy="64" rx="33" ry="2.6" fill="#e8e2d6" opacity=".9"/>
      <path d="M62 50c4-2 8-1 10 3" ${s('#a08060', 0.7)}/>
      <path d="M12 60h46c8 0 10-8 4-10" ${s(RED, 2)}/>
      <path d="M20 60v-5M34 60v-5M48 60v-5" ${s(RED, 1.6)}/>
      <rect x="14" y="51" width="40" height="4.5" rx="1.5" ${p('#b98559')}/>
      <path d="M24 51.6v3.3M34 51.6v3.3M44 51.6v3.3" ${s('#8a5a3b', 0.6)}/>
      <rect x="17" y="37" width="15" height="14" rx="1" ${p('#4f6b3a')}/>
      <path d="M24.5 37v14M17 43.5h15" stroke="${CREAM}" stroke-width="1.6"/>
      <path d="M24.5 37c-4-4-7 0-3 1.2zM24.5 37c4-4 7 0 3 1.2z" ${p(CREAM, 0.6)}/>
      <rect x="33" y="41" width="12" height="10" rx="1" ${p(CREAM, 0.55)}/>
      <path d="M39 41v10M33 46h12" stroke="${RED}" stroke-width="1.3"/>
      <rect x="23.5" y="27" width="11" height="10" rx="1" ${p(RED)}/>
      <path d="M29 27v10M23.5 32h11" stroke="${GOLD}" stroke-width="1.2"/>
      <path d="M29 27c-3.5-3.5-6 0-2.6 1zM29 27c3.5-3.5 6 0 2.6 1z" ${p(GOLD, 0.7)}/>
      <path d="M50 24l5.4 10h-10.8zM50 29l6.4 12H43.6z" ${p('#4a6b3d')}/>
      <rect x="49" y="41" width="2" height="4" ${p('#7a5a3f')}/>
      <circle cx="47.5" cy="33" r=".9" fill="#fff"/><circle cx="52.5" cy="37.5" r=".9" fill="#fff"/><circle cx="48" cy="38.5" r=".8" fill="#fff"/>
      ${sprinkles(rand, 6)}`;
  },
};

export const CARD_IDS = Object.keys(SCENES);

const cache = new Map();

// The SVG for one scene in one style. Unknown ids (from older saves) fall back to the wreath.
export function sceneArt(id, style) {
  const key = `${id}|${style}`;
  if (!cache.has(key)) {
    const draw = SCENES[id] ?? SCENES.wreath;
    const mode = style === 'line' ? 'line' : 'color';
    const seed = [...String(id)].reduce((a, c) => a + c.charCodeAt(0), 0);
    const body = draw(tools(mode), rng(seed));
    cache.set(key, `<svg viewBox="5 4 70 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g filter="url(#${mode === 'line' ? 'pc-ink' : 'pc-wc'})">${body}</g></svg>`);
  }
  return cache.get(key);
}

// The wavy ricrac border for watercolor cards, as a CSS border-image (it stretches to any size).
// Each side is a chain of humps; the 12-unit slices line up so the middle tiles repeat cleanly.
const ricracCache = new Map();
export function ricrac(color) {
  if (!ricracCache.has(color)) {
    const d = 'M6 6q3-3 6 0t6 0t6 0t6 0q3 3 0 6t0 6t0 6t0 6q-3 3-6 0t-6 0t-6 0t-6 0q-3-3 0-6t0-6t0-6t0-6z';
    const svgText = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'><path d='${d}' fill='none' stroke='${color}' stroke-width='2.2' stroke-linejoin='round'/></svg>`;
    // Single quotes inside the URL are escaped so the value can sit inside a style="..." attribute.
    ricracCache.set(color, `url('data:image/svg+xml,${encodeURIComponent(svgText).replace(/'/g, '%27')}')`);
  }
  return ricracCache.get(color);
}

// One finished card: paper, frame, scene. `num` is the door number shown in the corner.
export function coverCard({ motif, style, color }, num = '') {
  const st = style === 'line' ? 'line' : 'color';
  const frame = st === 'color' ? `--ricrac:${ricrac(color.fill)};` : '';
  return `<span class="dcard dcard-${st}" style="--frame:${color.fill};${frame}">
    <span class="frame"></span>
    ${num !== '' ? `<span class="card-num">${num}</span>` : ''}
    <span class="art">${sceneArt(motif, st)}</span>
  </span>`;
}
