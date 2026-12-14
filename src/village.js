// The Christmas village you walk into from Santa's ticket: an aurora night, a snowy village,
// a tree made of spinning light (one ornament per gift), a glowing swirl on the snow and a warm note.
// The moving lights are drawn on a <canvas>; the land is SVG; the aurora and text are CSS.
// spiralPoint and villageMessage have no DOM code, so tests/village.test.js can check them.

const TAU = Math.PI * 2;

// Where a point on the tree's spiral is. t: 0 = the top, 1 = the bottom.
// x and z are in units of the tree's base radius (-1..1); z > 0 means "in front".
export function spiralPoint(t, turns, phase, time, spin = 0.45) {
  const a = t * turns * TAU + phase + time * spin;
  return { x: Math.cos(a) * t, z: Math.sin(a) * t, y: t };
}

// The title and the warm note, one array item per line.
export function villageMessage(name, gifts) {
  return {
    title: `Merry Christmas, ${name}`,
    lines: [
      'Far up north, where the snow never stops falling, a little tree was lit tonight, just for you.',
      gifts > 0
        ? `Each of its ${gifts} ${gifts === 1 ? 'ornament' : 'ornaments'} is a gift from someone who thought of you this year.`
        : 'Every light on it is a wish for you.',
      'May your winter be soft, your home be warm, and the new year be kind to you.',
    ],
  };
}

// ---------- everything below touches the page ----------

const COLORS = {
  gold: [255, 212, 130], cream: [255, 244, 216], rose: [255, 168, 196], ice: [186, 222, 255],
  berry: [240, 82, 82], pine: [120, 226, 160],
};
const ORNAMENT_COLORS = ['berry', 'gold', 'pine', 'ice', 'rose'];

// A small soft dot, drawn once and stamped many times (much faster than drawing gradients each frame).
function glowSprite([r, g, b]) {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.16, `rgba(${r},${g},${b},1)`);
  grad.addColorStop(0.42, `rgba(${r},${g},${b},.32)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return c;
}

function makeParticles(ornaments) {
  const rand = Math.random;
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const p = { ribbon: [], body: [], ornaments: [], ground: [], snow: [] };
  // Two ribbons of light winding down the tree.
  for (const [k, color] of [[0, 'gold'], [1, 'rose']]) {
    for (let i = 0; i < 240; i++) {
      p.ribbon.push({ t: 0.03 + (i / 240) * 0.97, phase: k * Math.PI + (rand() - 0.5) * 0.12, color, s: 5 + rand() * 4, tw: rand() * TAU });
    }
  }
  // Glitter that fills the cone.
  for (let i = 0; i < 650; i++) {
    p.body.push({
      t: Math.sqrt(rand()), rf: Math.sqrt(rand()), phase: rand() * TAU,
      color: pick(['cream', 'cream', 'gold', 'ice', 'rose']), s: 3 + rand() * 4, tw: rand() * TAU,
    });
  }
  // One ornament per gift (at least 8 so the tree never looks bare).
  const n = Math.min(Math.max(ornaments, 8), 30);
  for (let i = 0; i < n; i++) {
    p.ornaments.push({ t: 0.14 + (i / n) * 0.82, phase: rand() * TAU, color: ORNAMENT_COLORS[i % ORNAMENT_COLORS.length], s: 15 + rand() * 6, tw: rand() * TAU });
  }
  // A two-armed swirl of light on the snow around the tree.
  for (let i = 0; i < 1000; i++) {
    const rr = 0.3 + Math.pow(rand(), 0.75) * 2.7;
    const arm = i % 2;
    p.ground.push({
      rr, phase: arm * Math.PI + rr * 2.1 + (rand() - 0.5) * 0.9, speed: 0.32 / (0.6 + rr),
      color: pick(['ice', 'ice', 'cream', 'gold']), s: 3.5 + rand() * 5 * (1.2 - rr / 3.5), tw: rand() * TAU, al: 0.5 + rand() * 0.5,
    });
  }
  for (let i = 0; i < 120; i++) {
    p.snow.push({ x: rand(), y: rand(), r: 0.6 + rand() * 2, v: 14 + rand() * 30, drift: rand() * TAU });
  }
  return p;
}

function starPath(ctx, x, y, outer, inner) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  ctx.closePath();
}

function startCanvas(canvas, ornaments, still) {
  const ctx = canvas.getContext('2d');
  const sprites = Object.fromEntries(Object.entries(COLORS).map(([k, v]) => [k, glowSprite(v)]));
  const parts = makeParticles(ornaments);
  let W = 0, H = 0, frame = 0, last = performance.now();
  const t0 = last;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const dot = (sprite, x, y, size, alpha) => {
    ctx.globalAlpha = alpha;
    ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
  };

  function draw(now) {
    const time = (now - t0) / 1000;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const cx = W / 2, top = H * 0.13, bottom = H * 0.53;
    const R = Math.min(W * 0.3, (bottom - top) * 0.42);
    const k = R / 110; // sizes were tuned for a tree 110px wide
    ctx.clearRect(0, 0, W, H);

    // soft moonlight pooled around the tree's base
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    const pool = ctx.createRadialGradient(cx, bottom, 0, cx, bottom, R * 2.6);
    pool.addColorStop(0, 'rgba(200,230,255,.32)');
    pool.addColorStop(1, 'rgba(200,230,255,0)');
    ctx.fillStyle = pool;
    ctx.beginPath(); ctx.ellipse(cx, bottom, R * 2.6, R * 0.75, 0, 0, TAU); ctx.fill();

    ctx.globalCompositeOperation = 'lighter';
    // the swirl on the snow: inner rings turn faster
    for (const p of parts.ground) {
      const a = p.phase + time * p.speed;
      const x = cx + Math.cos(a) * p.rr * R;
      const y = bottom + R * 0.05 + Math.sin(a) * p.rr * R * 0.2;
      dot(sprites[p.color], x, y, p.s * k, p.al * (0.55 + 0.45 * Math.sin(time * 2.4 + p.tw)));
    }
    // glitter inside the tree
    for (const p of parts.body) {
      const s = spiralPoint(p.t, 1, p.phase, time, 0.35);
      const depth = (s.z * p.rf + 1) / 2;
      const x = cx + s.x * p.rf * R;
      const y = top + p.t * (bottom - top);
      dot(sprites[p.color], x, y, p.s * k * (0.7 + 0.5 * depth), (0.2 + 0.6 * depth) * (0.6 + 0.4 * Math.sin(time * 3 + p.tw)));
    }
    // the two ribbons
    for (const p of parts.ribbon) {
      const s = spiralPoint(p.t, 5, p.phase, time);
      const depth = (s.z + 1) / 2;
      dot(sprites[p.color], cx + s.x * R, top + p.t * (bottom - top), p.s * k * (0.6 + 0.6 * depth), 0.25 + 0.75 * depth);
    }
    // ornaments, one per gift
    for (const p of parts.ornaments) {
      const s = spiralPoint(p.t, 1, p.phase, time, 0.35);
      const depth = (s.z + 1) / 2;
      const pulse = 0.75 + 0.25 * Math.sin(time * 1.6 + p.tw);
      dot(sprites[p.color], cx + s.x * R * 0.96, top + p.t * (bottom - top), p.s * k * (0.6 + 0.6 * depth) * pulse, 0.3 + 0.7 * depth);
    }
    // the star: slow turning rays, a breathing halo and the star itself
    const sy = top - 4 * k;
    ctx.save();
    ctx.translate(cx, sy);
    ctx.rotate(time * 0.25);
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      const len = R * (i % 2 ? 0.55 : 0.85);
      const ray = ctx.createLinearGradient(0, 0, len, 0);
      ray.addColorStop(0, 'rgba(255,225,160,.55)');
      ray.addColorStop(1, 'rgba(255,225,160,0)');
      ctx.globalAlpha = 0.7 + 0.3 * Math.sin(time * 2 + i);
      ctx.fillStyle = ray;
      ctx.beginPath(); ctx.moveTo(0, -1.6 * k); ctx.lineTo(len, 0); ctx.lineTo(0, 1.6 * k); ctx.fill();
    }
    ctx.restore();
    dot(sprites.gold, cx, sy, R * (0.85 + 0.12 * Math.sin(time * 1.8)), 0.9);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#fff3c9';
    ctx.shadowColor = 'rgba(255,210,120,.9)';
    ctx.shadowBlur = 14 * k;
    starPath(ctx, cx, sy, 13 * k, 5.5 * k);
    ctx.fill();
    ctx.shadowBlur = 0;

    // falling snow
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (const f of parts.snow) {
      if (!still) {
        f.y += (f.v * dt) / H;
        f.x += (Math.sin(time * 0.8 + f.drift) * 10 * dt) / W;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
      }
      ctx.globalAlpha = 0.5 + f.r / 5;
      ctx.beginPath(); ctx.arc(f.x * W, f.y * H, f.r, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (!still && canvas.isConnected) frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);
  return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); };
}

// The land: far hills, a pine forest, a few cottages with warm windows, and night snow.
// viewBox top edge = the horizon; the sides crop away on narrow phones, so cottages sit near the middle.
function landSvg() {
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let trees = '';
  for (let x = -4; x < 404; x += 3 + rand() * 4) {
    const h = 7 + rand() * 15, w = h * 0.36, base = 31 + rand() * 3;
    trees += `<path d="M${x.toFixed(1)} ${(base - h).toFixed(1)}l${w.toFixed(1)} ${h.toFixed(1)}h${(-2 * w).toFixed(1)}z"/>`;
  }
  const cottage = (x, y, s, flip) => `
    <g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <circle cx="0" cy="-3" r="9" fill="rgba(255,196,110,.22)"/>
      <rect x="-7" y="-6" width="14" height="9" fill="#2b3f5e"/>
      <path d="M-9 -6l9-7 9 7z" fill="#22324d"/><path d="M-9 -6l9-7 9 7-1.5 .8-7.5-5.8-7.5 5.8z" fill="#e8f1f8"/>
      <rect x="3.5" y="-14" width="2.4" height="5" fill="#22324d"/>
      <rect x="-4.5" y="-3.5" width="3.4" height="3.4" fill="#ffd27a"/><rect x="1.2" y="-3.5" width="3.4" height="3.4" fill="#ffc35e"/>
    </g>`;
  return `
    <svg class="village-land" viewBox="0 0 400 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="vg-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4f6d93"/><stop offset=".3" stop-color="#5f7da3"/><stop offset="1" stop-color="#8ba4c0"/>
        </linearGradient>
      </defs>
      <path d="M0 22Q50 6 110 16T230 12T330 16T400 14V60H0z" fill="#1d3352"/>
      <g fill="#0f2038">${trees}</g>
      <path d="M0 33Q100 27 200 31T400 31V200H0z" fill="url(#vg-snow)"/>
      ${cottage(134, 34, 1, false)}${cottage(148, 36, 0.75, true)}${cottage(254, 35, 0.8, true)}${cottage(268, 33.5, 1, false)}
    </svg>`;
}

// The text on the music buttons (the app updates every [data-music] button when music starts or stops).
export const musicLabel = (on) => (on ? '♪ Music on' : '♪ Music off');

// Opens the village on top of the page. Calls onClose after it fades away.
export function openVillage({ name, gifts, esc, music, onClose }) {
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const msg = villageMessage(name, gifts);
  const el = document.createElement('div');
  el.className = `village${still ? ' still' : ''}`;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', msg.title);
  el.innerHTML = `
    <div class="aurora a1"></div><div class="aurora a2"></div>
    ${landSvg()}
    <canvas class="village-sky" aria-hidden="true"></canvas>
    <button class="village-skip" data-village="close">Skip</button>
    ${music ? `<button class="music-btn village-music" data-village="music" data-music>${musicLabel(music.playing)}</button>` : ''}
    <div class="village-words" style="--n:${msg.lines.length}">
      <p class="village-title">${esc(msg.title)}</p>
      <div class="village-note">${msg.lines.map((l, i) => `<p style="--d:${i}">${esc(l)}</p>`).join('')}</div>
      <button class="btn primary village-go" data-village="close">Open Santa's letter ✉</button>
    </div>`;
  document.body.appendChild(el);
  document.body.style.overflow = 'hidden';
  const stop = startCanvas(el.querySelector('canvas'), gifts, still);

  // Music starts with the village. If the browser wants a tap first, the first tap anywhere starts it.
  if (music && !music.userOff) music.play();
  el.addEventListener('pointerdown', (e) => {
    if (music && !music.playing && !music.userOff && !e.target.closest('[data-village="music"]')) music.play();
  });

  let closing = false;
  el.addEventListener('click', (e) => {
    if (music && e.target.closest('[data-village="music"]')) { music.toggle(); return; }
    if (!e.target.closest('[data-village="close"]') || closing) return;
    closing = true;
    el.classList.add('leaving');
    setTimeout(() => {
      stop();
      el.remove();
      document.body.style.overflow = '';
      onClose?.();
    }, still ? 0 : 900);
  });
}
