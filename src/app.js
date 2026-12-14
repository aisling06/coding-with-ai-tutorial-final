// The app: screens, the gift flow, opening gifts and the easter eggs.
// Pages are picked by the URL hash:  #/  (home)   #/h/<id>  (a house)   #/h/<id>/finale
import {
  THEMES, SHAPES, COVER_COLORS, COVER_STYLES, MOTIFS, GIFTS, GIFT_VIBES, giftsForVibe, DEFAULT_THEME, DEFAULT_SHAPE, findById,
} from './catalog.js';
import { countdown, waitText, isUnlocked, formatShortDate, formatLongDate, SLOT_COUNT } from './calendar.js';
import { PAGES, freeSlots, validateGift, signature, summarize, possessive, MAX_LETTER, MAX_NAME } from './house.js';
import { giftArt, roofArt, gnomeArt, catArt, santaArt, envelopeArt } from './art.js';
import { coverCard } from './cards.js';
import { store, ownerToken, saveOwnerToken, myHouseIds, forgetOwnerToken } from './store/index.js';
import { now, demoDate, pretendItIs, setDemoDate } from './clock.js';
import { compressPhoto } from './photo.js';
import { openVillage, musicLabel } from './village.js';
import { music } from './music.js';

const app = document.getElementById('app');
const sheet = document.getElementById('sheet');
const toastEl = document.getElementById('toast');

const state = {
  house: null,
  covers: [],
  gifts: [],      // full gifts with letters: only for the owner, only from Christmas on
  token: null,
  page: 1,
  flow: null,     // the friend's gift in progress
};

// ---------- small helpers ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const asFriend = () => sessionStorage.getItem('pinecone:asFriend') === '1';
const isOwner = () => Boolean(state.token) && !asFriend();
const unlocked = () => state.house && isUnlocked(state.house.year, now());
const coverFor = (slot) => state.covers.find((c) => c.slot === slot);
const giftFor = (slot) => state.gifts.find((g) => g.slot === slot);
const shareLink = (id) => `${location.origin}${location.pathname}#/h/${id}`;
const shapeOf = (h) => findById(SHAPES, h?.shape) ?? findById(SHAPES, DEFAULT_SHAPE);
const houseName = (h) => `${possessive(h.ownerName)} ${shapeOf(h).title}`;

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function applyTheme(themeId) {
  const t = findById(THEMES, themeId) ?? findById(THEMES, DEFAULT_THEME);
  const root = document.documentElement.style;
  for (const key of ['bg', 'bg2', 'roof', 'wall', 'cellA', 'cellB', 'cellC', 'accent']) root.setProperty(`--${key}`, t[key]);
  root.setProperty('--brick', t.id === 'pine' ? '#a1483c' : t.roof);
}

function openSheet(html, cls = '') {
  sheet.className = `sheet open ${cls}`;
  sheet.innerHTML = `<div class="sheet-backdrop" data-action="close-sheet"></div><div class="sheet-card" role="dialog" aria-modal="true">${html}</div>`;
}
function closeSheet() {
  sheet.className = 'sheet';
  sheet.innerHTML = '';
  state.flow = null;
}

function topbar() {
  return `
    <header class="topbar">
      <a class="brand" href="#/"><span class="brand-star">✷</span> Pinecone Cottage</a>
      <nav>
        ${state.house && isOwner() ? `<button class="link" data-action="journal">Journal</button>` : ''}
        <a class="link" href="#/">My houses</a>
        <button class="link" data-action="demo">Demo</button>
      </nav>
    </header>`;
}

// Color and style pickers, used on the home page and in "Customize".
function themePicker(selected, asButtons = false) {
  return `<div class="themes">${THEMES.map((t) => asButtons
    ? `<button class="theme-pick ${t.id === selected ? 'on' : ''}" data-action="theme-pick" data-id="${t.id}">
         <span class="theme-dot" style="--a:${t.bg};--b:${t.roof}"></span><span>${t.name}</span></button>`
    : `<label class="theme-pick"><input type="radio" name="theme" value="${t.id}" ${t.id === selected ? 'checked' : ''}>
         <span class="theme-dot" style="--a:${t.bg};--b:${t.roof}"></span><span>${t.name}</span></label>`).join('')}</div>`;
}

function shapePicker(selected, asButtons = false) {
  return `<div class="shapes">${SHAPES.map((s) => asButtons
    ? `<button class="shape-pick ${s.id === selected ? 'on' : ''}" data-action="shape-pick" data-id="${s.id}">
         <span class="shape-thumb shape-${s.id}">${roofArt(s.id, { smoke: false })}</span><span>${s.name}</span></button>`
    : `<label class="shape-pick"><input type="radio" name="shape" value="${s.id}" ${s.id === selected ? 'checked' : ''}>
         <span class="shape-thumb shape-${s.id}">${roofArt(s.id, { smoke: false })}</span><span>${s.name}</span></label>`).join('')}</div>`;
}

// ---------- routing ----------
async function route() {
  closeSheet();
  if (!location.hash.endsWith('/finale')) music.stop();
  document.querySelector('.village')?.remove();
  document.body.style.overflow = '';
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'h' && parts[1]) {
    await loadHouse(parts[1]);
    if (parts[2] === 'finale') return renderFinale();
    return renderHouse();
  }
  state.house = null;
  applyTheme(DEFAULT_THEME);
  return renderHome();
}

async function loadHouse(id) {
  try {
    state.house = await store.getHouse(id);
  } catch (err) {
    state.house = null;
    toast(err.message);
  }
  if (!state.house) return;
  applyTheme(state.house.theme);
  state.token = ownerToken(id);
  state.covers = await store.listCovers(id);
  state.gifts = [];
  if (isOwner() && unlocked()) {
    try {
      state.gifts = await store.openGifts(id, state.token);
    } catch (err) {
      toast(err.message);
    }
  }
}

// ---------- home: build a house, or go back to yours ----------
async function renderHome() {
  const mine = [];
  for (const id of myHouseIds()) {
    const h = await store.getHouse(id).catch(() => null);
    if (h) mine.push(h);
  }
  app.innerHTML = `
    ${topbar()}
    <main class="home">
      <div class="hero">
        <div class="hero-roof shape-${DEFAULT_SHAPE}" id="hero-roof">${roofArt(DEFAULT_SHAPE)}</div>
        <p class="eyebrow">Pinecone Cottage</p>
        <h1>A little house<br>that collects Christmas gifts</h1>
        <p class="lede">Build a house with 25 tiny doors and send the link to your friends.
          Each friend picks a door and hides a gift and a letter behind it.
          On Christmas Day, you open them one by one.</p>
      </div>

      ${mine.length ? `
        <section class="card">
          <h2>My houses</h2>
          <ul class="my-houses">
            ${mine.map((h) => `<li><a href="#/h/${esc(h.id)}"><span class="swatch" style="background:${findById(THEMES, h.theme)?.bg}"></span>${esc(houseName(h))}<span class="arrow">→</span></a></li>`).join('')}
          </ul>
        </section>` : ''}

      <form class="card create" data-form="create">
        <h2>${mine.length ? 'Build another house' : 'Build your house'}</h2>
        <label class="field">
          <span>Whose house is it?</span>
          <input name="ownerName" maxlength="${MAX_NAME}" placeholder="Your name, e.g. Mia" autocomplete="off" required>
        </label>
        <fieldset class="field">
          <legend>Style</legend>
          ${shapePicker(DEFAULT_SHAPE)}
        </fieldset>
        <fieldset class="field">
          <legend>Color</legend>
          ${themePicker(DEFAULT_THEME)}
        </fieldset>
        <button class="btn primary" type="submit">Build it and start collecting →</button>
      </form>
      ${store.mode === 'local' ? `<p class="fine">Demo mode: houses live in this browser only. Open the page without <b>?demo</b> to make a house friends can open anywhere.</p>` : ''}
    </main>`;
}

// ---------- the house ----------
function slotHTML(slot) {
  const c = coverFor(slot);
  const wide = slot === SLOT_COUNT ? ' wide' : '';
  const tint = ['a', 'b', 'c'][slot % 3];
  if (!c) {
    const canAdd = !isOwner() && !unlocked();
    return `
      <button class="slot empty tint-${tint}${wide}" data-action="slot" data-slot="${slot}" aria-label="Door ${slot}, empty">
        <span class="num">${slot}</span>
        ${canAdd ? '<span class="plus">+</span>' : ''}
      </button>`;
  }
  const g = giftFor(slot);
  if (c.opened && g) {
    return `
      <button class="slot opened${wide}" data-action="slot" data-slot="${slot}" aria-label="Door ${slot}, opened: ${esc(findById(GIFTS, g.giftId)?.name)}">
        <span class="num small">${slot}</span>
        <span class="gift-mini">${giftArt(g.giftId)}</span>
      </button>`;
  }
  const color = findById(COVER_COLORS, c.coverColor) ?? COVER_COLORS[0];
  const ready = isOwner() && unlocked();
  return `
    <button class="slot covered${wide}${ready ? ' ready' : ''}" data-action="slot" data-slot="${slot}" aria-label="Door ${slot}, a gift is waiting">
      ${coverCard({ motif: c.coverMotif, style: c.coverStyle, color }, slot)}
      <span class="door"></span>
      ${ready ? '<span class="ribbon">Open</span>' : ''}
    </button>`;
}

function countdownInner() {
  const t = countdown(state.house.year, now());
  return `<b>${t.days}</b>d <b>${pad(t.hours)}</b>h <b>${pad(t.minutes)}</b>m <b>${pad(t.seconds)}</b>s`;
}

function countdownHTML() {
  if (unlocked()) return `<p class="subtitle script">Merry Christmas</p>`;
  return `<p class="countdown" id="countdown">${countdownInner()}</p>`;
}

function renderHouse() {
  if (!state.house) {
    app.innerHTML = `${topbar()}<main class="home"><section class="card center"><h2>We can't find this house</h2><p class="lede">The link may be cut off, or the house lives on another device.</p><a class="btn primary" href="#/">Build your own house</a></section></main>`;
    return;
  }
  const h = state.house;
  const shape = shapeOf(h);
  const open = unlocked();
  const owner = isOwner();
  const total = state.covers.length;
  const openedCount = state.covers.filter((c) => c.opened).length;
  const allOpened = owner && open && total > 0 && openedCount === total;
  const page = PAGES.find((p) => p.id === state.page) ?? PAGES[0];
  const showGnome = open || total >= 5;

  let status;
  if (open) status = owner ? `Opened <b>${openedCount}</b> of ${plural(total, 'gift')}` : `${esc(h.ownerName)} received <b>${total}</b> ${total === 1 ? 'gift' : 'gifts'}`;
  else status = `<b>${total}</b> ${total === 1 ? 'gift' : 'gifts'} received <span class="dot">·</span> ${SLOT_COUNT} doors`;

  let primary;
  if (owner && !open) primary = `<button class="btn primary" data-action="share">${total ? 'Invite another friend' : 'Invite your first friend'}</button>`;
  else if (owner && allOpened) primary = `<button class="btn primary" data-action="ticket">See my finale ticket</button>`;
  else if (owner && open) primary = total ? `<p class="hint">Tap a door to open your friend's gift</p>` : `<p class="hint">Your house is empty this year. Invite friends earlier next time!</p>`;
  else if (!open) primary = freeSlots(state.covers).length
    ? `<button class="btn primary" data-action="give">Pick a door and hide a gift</button>`
    : `<p class="hint">All 25 doors are taken!</p>`;
  else primary = `<p class="hint">It's Christmas: this house is sealed</p>`;

  const secondary = owner
    ? `<button class="btn ghost" data-action="customize">Customize</button>`
    : `<a class="btn ghost" href="#/">Build my own house</a>`;

  app.innerHTML = `
    ${topbar()}
    ${asFriend() && state.token ? `<div class="banner">You're viewing your house as a friend · <button class="link" data-action="as-owner">Back to owner view</button></div>` : ''}
    <main class="house-screen">
      <h1 class="house-title">${esc(possessive(h.ownerName))} <span>${shape.title}</span></h1>
      ${countdownHTML()}

      <div class="cottage shape-${shape.id} ${open ? 'is-open' : ''}">
        <div class="roof">
          ${roofArt(shape.id)}
          ${showGnome ? `<button class="gnome" data-action="gnome" aria-label="A little guest on the roof">${gnomeArt()}</button>` : ''}
        </div>
        <div class="wall">
          <div class="grid page-${page.id}">
            ${page.slots.map(slotHTML).join('')}
          </div>
        </div>
        <div class="doorstep">
          ${open ? `<button class="cat" data-action="cat" aria-label="A cat on the doorstep">${catArt()}</button>` : ''}
        </div>
        <div class="bubble" id="bubble" hidden></div>
      </div>

      <div class="pager" role="tablist">
        ${PAGES.map((p) => `<button role="tab" class="${p.id === page.id ? 'on' : ''}" data-action="page" data-page="${p.id}">${p.label}</button>`).join('')}
      </div>

      <p class="status">${status}</p>
      <div class="actions">${primary}${secondary}</div>
    </main>`;

  if (allOpened && !h.ticketKept && !sessionStorage.getItem(`pinecone:ticketShown:${h.id}`)) {
    sessionStorage.setItem(`pinecone:ticketShown:${h.id}`, '1');
    setTimeout(showTicket, 600);
  }
}

// ---------- friend: pick a door → cover → gift → letter ----------
function startFlow(slot) {
  state.flow = {
    step: 1, slot, coverMotif: MOTIFS[0].id, coverStyle: 'color', coverColor: 'red',
    filter: 'all', vibe: GIFT_VIBES[0].id, giftId: null, letter: '', fromName: '', anonymous: false, photo: '',
  };
  renderFlow();
}

function flowHeader(title) {
  const f = state.flow;
  return `
    <div class="flow-head">
      <span class="step">Door ${f.slot} · ${f.step}/3</span>
      <h2>${title}</h2>
      <button class="x" data-action="close-sheet" aria-label="Close">×</button>
    </div>`;
}

function renderFlow() {
  const f = state.flow;
  if (!f) return;
  const owner = esc(state.house.ownerName);
  const color = findById(COVER_COLORS, f.coverColor);
  if (f.step === 1) {
    const options = MOTIFS.flatMap((m) => COVER_STYLES.map((s) => ({ motif: m.id, style: s.id, name: m.name })))
      .filter((o) => f.filter === 'all' || o.style === f.filter);
    openSheet(`
      ${flowHeader('Choose a card for this door')}
      <div class="cover-preview">${coverCard({ motif: f.coverMotif, style: f.coverStyle, color }, f.slot)}</div>
      <p class="caption">${esc(findById(MOTIFS, f.coverMotif).name)} · ${esc(findById(COVER_STYLES, f.coverStyle).name)}</p>
      <div class="colors">
        ${COVER_COLORS.map((c) => `<button class="color-dot ${c.id === f.coverColor ? 'on' : ''}" style="background:${c.fill}" data-action="cover-color" data-id="${c.id}" aria-label="${c.name}"></button>`).join('')}
      </div>
      <div class="tabs">
        ${[{ id: 'all', name: 'All' }, ...COVER_STYLES].map((t) => `<button class="${t.id === f.filter ? 'on' : ''}" data-action="cover-filter" data-id="${t.id}">${t.name}</button>`).join('')}
      </div>
      <div class="cover-grid">
        ${options.map((o) => `
          <button class="cover-opt ${o.motif === f.coverMotif && o.style === f.coverStyle ? 'on' : ''}"
            data-action="cover-pick" data-motif="${o.motif}" data-style="${o.style}" aria-label="${o.name}">
            ${coverCard({ motif: o.motif, style: o.style, color })}
          </button>`).join('')}
      </div>
      <div class="flow-nav">
        <button class="btn ghost" data-action="close-sheet">‹ Other door</button>
        <button class="btn primary" data-action="flow-next">Next · pick a gift →</button>
      </div>`, 'flow');
  } else if (f.step === 2) {
    openSheet(`
      ${flowHeader(`What would you like to give ${owner}?`)}
      <p class="vibe-q">What's ${owner}'s vibe?</p>
      <div class="vibes">
        ${GIFT_VIBES.map((v) => `<button class="${v.id === f.vibe ? 'on' : ''}" data-action="gift-vibe" data-id="${v.id}">${v.name}</button>`).join('')}
      </div>
      <p class="caption">${esc(findById(GIFT_VIBES, f.vibe).blurb)}</p>
      <div class="shelf">
        ${giftsForVibe(f.vibe).map((g) => `
          <button class="shelf-item ${g.id === f.giftId ? 'on' : ''}" data-action="gift-pick" data-id="${g.id}">
            ${giftArt(g.id)}<span>${g.name}</span>
          </button>`).join('')}
      </div>
      <div class="flow-nav">
        <button class="btn ghost" data-action="flow-back">‹ Back</button>
        <button class="btn primary" data-action="flow-next" ${f.giftId ? '' : 'disabled'}>Next · write a letter →</button>
      </div>`, 'flow');
  } else if (f.step === 3) {
    openSheet(`
      ${flowHeader('Tuck a letter in with your gift')}
      <div class="letter paper">
        <p class="date">${formatLongDate(now())}</p>
        <p class="dear">Dear ${owner},</p>
        <textarea name="letter" maxlength="${MAX_LETTER}" rows="6" placeholder="Write your Christmas wishes…">${esc(f.letter)}</textarea>
        <div class="sign">
          <span>Love,</span>
          <input name="fromName" maxlength="${MAX_NAME}" placeholder="your name" value="${esc(f.fromName)}" ${f.anonymous ? 'disabled' : ''}>
        </div>
        <label class="check"><input type="checkbox" name="anonymous" ${f.anonymous ? 'checked' : ''}> Send anonymously and let them guess</label>
        <label class="polaroid ${f.photo ? 'has' : ''}">
          ${f.photo ? `<img src="${esc(f.photo)}" alt="Your attached photo">` : '<span>＋ Add a photo</span>'}
          <input type="file" name="photo" accept="image/*" hidden>
        </label>
        ${f.photo ? '<button class="link small" data-action="photo-remove">Remove photo</button>' : ''}
      </div>
      <div class="flow-nav">
        <button class="btn ghost" data-action="flow-back">‹ Back</button>
        <button class="btn primary" data-action="flow-submit">Seal it in ✉</button>
      </div>`, 'flow');
  } else {
    openSheet(`
      <div class="done">
        <div class="done-envelope">${envelopeArt()}</div>
        <h2>Your gift is hidden!</h2>
        <p>It's behind door ${f.slot}, under the ${esc(findById(MOTIFS, f.coverMotif).name)} card.<br>${owner} can open it on Christmas Day.</p>
        <div class="flow-nav">
          <button class="btn ghost" data-action="close-sheet">Back to the house</button>
          <a class="btn primary" href="#/">Build my own house</a>
        </div>
      </div>`, 'flow');
  }
}

async function submitFlow() {
  const f = state.flow;
  const gift = { ...f };
  const errors = validateGift(gift, state.covers);
  if (errors.length) return toast(errors[0]);
  try {
    const cover = await store.addGift(state.house.id, gift);
    state.covers.push(cover);
    f.step = 4;
    renderFlow();
    renderHouse();
  } catch (err) {
    toast(err.message);
    state.covers = await store.listCovers(state.house.id);
    renderHouse();
  }
}

// ---------- owner: open a gift ----------
async function openSlot(slot, button) {
  const g = giftFor(slot);
  if (!g) return;
  if (!g.opened) {
    button?.classList.add('opening');
    await new Promise((r) => setTimeout(r, 650));
    try {
      await store.markOpened(state.house.id, state.token, slot);
      g.opened = true;
      const c = coverFor(slot);
      if (c) c.opened = true;
    } catch (err) {
      return toast(err.message);
    }
  }
  showGift(g);
  renderHouse();
}

function showGift(g) {
  const gift = findById(GIFTS, g.giftId);
  openSheet(`
    <div class="reveal">
      <button class="x" data-action="close-sheet" aria-label="Close">×</button>
      <p class="step">Door ${g.slot}</p>
      <div class="reveal-gift">${giftArt(g.giftId)}</div>
      <h2>${esc(gift?.name)}</h2>
      <div class="letter paper read">
        <p class="date">${formatShortDate(g.createdAt)}</p>
        <p class="dear">Dear ${esc(state.house.ownerName)},</p>
        <p class="body">${esc(g.letter).replace(/\n/g, '<br>')}</p>
        <p class="sign"><span>Love,</span> ${esc(signature(g))}</p>
        ${g.photo ? `<div class="polaroid has static"><img src="${esc(g.photo)}" alt="A photo your friend tucked in"></div>` : ''}
      </div>
      <button class="btn primary" data-action="close-sheet">Keep it ♥</button>
    </div>`, 'reveal-sheet');
}

// ---------- owner: invite, customize, journal ----------
function showShare() {
  const link = shareLink(state.house.id);
  openSheet(`
    <div class="flow-head"><h2>Send your house to friends</h2><button class="x" data-action="close-sheet" aria-label="Close">×</button></div>
    <p class="lede">Friends open the link, pick a door, and hide a gift. Nobody can read anyone else's letter, and you have to wait until Christmas too.</p>
    <div class="link-box"><input readonly value="${esc(link)}" id="share-link"></div>
    <div class="flow-nav">
      ${navigator.share ? '<button class="btn ghost" data-action="native-share">Share…</button>' : ''}
      <button class="btn primary" data-action="copy-link">Copy link</button>
    </div>
    ${store.mode === 'local' ? '<p class="fine">Demo mode: this link only works on this device, in this browser. To try the friend side, tap Demo → View as a friend.</p>' : ''}`);
}

function showCustomize() {
  const h = state.house;
  openSheet(`
    <div class="flow-head"><h2>Customize your house</h2><button class="x" data-action="close-sheet" aria-label="Close">×</button></div>
    <p class="picker-label">Style</p>
    ${shapePicker(shapeOf(h).id, true)}
    <p class="picker-label">Color</p>
    ${themePicker(h.theme, true)}`);
}

function showJournal() {
  const open = unlocked();
  const rows = [...state.covers].sort((a, b) => a.createdAt.localeCompare(b.createdAt)).map((c) => {
    const g = giftFor(c.slot);
    const text = open && g
      ? `Door ${c.slot}: ${esc(findById(GIFTS, g.giftId)?.name)} from <b>${esc(signature(g))}</b>`
      : `Someone hid a gift behind door ${c.slot}`;
    return `<li><span class="when">${formatShortDate(c.createdAt)}</span><span>${text}</span></li>`;
  });
  openSheet(`
    <div class="flow-head"><h2>House journal</h2><button class="x" data-action="close-sheet" aria-label="Close">×</button></div>
    ${rows.length ? `<ol class="journal">${rows.join('')}</ol>` : '<p class="lede">No visitors yet. Send your link to a friend!</p>'}
    ${open ? '' : '<p class="fine">Names stay secret until Christmas.</p>'}`);
}

// ---------- easter eggs ----------
function say(text, cls) {
  const b = document.getElementById('bubble');
  if (!b) return;
  b.textContent = text;
  b.className = `bubble ${cls}`;
  b.hidden = false;
  clearTimeout(say.t);
  say.t = setTimeout(() => { b.hidden = true; }, 2600);
}

function gnomeLine() {
  if (unlocked()) return 'Merry Christmas! Go open your gifts!';
  const lines = [`${waitText(state.house.year, now())}. Patience!`, "Shh… I'm guarding your gifts", `${plural(state.covers.length, 'gift')} hidden so far`];
  return lines[Math.floor(Math.random() * lines.length)];
}

function showTicket() {
  const s = summarize(state.gifts);
  openSheet(`
    <div class="ticket-wrap">
      <div class="ticket">
        <div class="ticket-main">
          <p class="post">— North Pole Post —</p>
          <div class="santa">${santaArt()}</div>
          <h2>The Christmas Finale</h2>
          <p>Join me for the final chapter.</p>
          <p class="script">Santa</p>
        </div>
        <div class="ticket-stub">
          <span>ADMIT</span><b>ONE</b><span>DEC</span><b>25</b><span class="barcode"></span>
        </div>
      </div>
      <p class="caption">You received ${plural(s.total, 'gift')} this year</p>
      <a class="btn primary" href="#/h/${esc(state.house.id)}/finale">Enter the finale →</a>
      <button class="link" data-action="keep-ticket">Keep my ticket for later</button>
    </div>`, 'ticket-sheet');
}

function renderFinale() {
  const h = state.house;
  if (!h || !isOwner() || !unlocked()) {
    location.hash = h ? `#/h/${h.id}` : '#/';
    return;
  }
  const s = summarize(state.gifts);
  const who = s.friends ? plural(s.friends, 'friend') : 'your friends';
  const secret = s.secret ? `, plus ${s.secret} secret ${s.secret === 1 ? 'admirer' : 'admirers'} who wouldn't sign,` : '';
  app.innerHTML = `
    ${topbar()}
    <main class="finale">
      <p class="eyebrow">The Christmas Finale</p>
      <h1>Merry Christmas, ${esc(h.ownerName)}</h1>
      <div class="letter paper read santa-letter">
        <div class="santa small">${santaArt()}</div>
        <p class="dear">Dear ${esc(h.ownerName)},</p>
        <p class="body">This winter, ${who}${secret} tucked <b>${plural(s.total, 'gift')}</b> into your little ${esc(shapeOf(h).title.toLowerCase())}.</p>
        <p class="body">I checked every door myself: each one was wrapped with so much care. Your house will be right here. Next winter, remember to light it up again.</p>
        <p class="sign"><span>Love,</span> Santa</p>
      </div>
      ${s.names.length ? `<div class="names">${s.names.map((n) => `<span>${esc(n)}</span>`).join('')}${s.secret ? `<span>Secret friend ×${s.secret}</span>` : ''}</div>` : ''}
      <div class="collage">${state.gifts.map((g) => `<span>${giftArt(g.giftId)}</span>`).join('')}</div>
      <button class="link" data-action="village">✦ Visit the Christmas village again</button>
      <button class="music-btn" data-action="music" data-music>${musicLabel(music.playing)}</button>
      <a class="btn primary" href="#/h/${esc(h.id)}">Back to my house</a>
    </main>`;
  showVillage();
}

// The finale starts in a little snowy village; its button fades it away to reveal Santa's letter.
function showVillage() {
  if (document.querySelector('.village')) return;
  window.scrollTo(0, 0);
  openVillage({ name: state.house.ownerName, gifts: state.gifts.length, esc, music });
}

// ---------- demo panel ----------
function showDemo() {
  const fake = demoDate();
  const h = state.house;
  const canSeed = h && !unlocked() && store.mode === 'local';
  const canOpenAll = h && isOwner() && unlocked() && state.covers.some((c) => !c.opened);
  openSheet(`
    <div class="flow-head"><h2>Demo controls</h2><button class="x" data-action="close-sheet" aria-label="Close">×</button></div>
    <p class="fine">Backend: <b>${store.mode === 'local' ? 'Demo mode (this browser)' : 'Online'}</b> · Now: <b>${now().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</b>${fake ? ' (pretend)' : ''}</p>
    <div class="demo-list">
      ${store.mode === 'local' ? `
        <button class="btn ghost" data-action="demo-christmas">Pretend it's December 25</button>
        <button class="btn ghost" data-action="demo-dec">Pretend it's December 4</button>
        ${fake ? '<button class="btn ghost" data-action="demo-real">Back to the real date</button>' : ''}` : '<p class="fine">Online, the server uses the real date to decide when gifts open.</p>'}
      ${h && state.token ? `<button class="btn ghost" data-action="${asFriend() ? 'as-owner' : 'as-friend'}">${asFriend() ? 'Back to owner view' : 'View as a friend'}</button>` : ''}
      ${canSeed ? '<button class="btn ghost" data-action="demo-seed">Let "friends" fill 24 doors</button>' : ''}
      ${canOpenAll ? '<button class="btn ghost" data-action="demo-open-all">Open every door (skip to the finale)</button>' : ''}
      ${store.mode === 'local' ? '<button class="btn danger" data-action="demo-reset">Delete every house on this device</button>' : ''}
    </div>`);
}

const SAMPLE_FRIENDS = ['Lily', 'Leo', 'Mia', 'Noah', 'Ava', 'Sam', 'Chloe', 'Theo'];
const SAMPLE_LINES = [
  'Merry Christmas! May every cup of cocoa this year be exactly the right temperature.',
  'Thank you for walking through this year with me. This should go perfectly with your scarf.',
  'Guess who? Hint: we survived finals week in the library together.',
  'Wishing you a winter full of snow, twinkly lights and lots of hugs.',
];

async function seedDemo() {
  const id = state.house.id;
  const free = freeSlots(state.covers).filter((s) => s !== SLOT_COUNT).slice(0, 24);
  for (const [i, slot] of free.entries()) {
    await store.addGift(id, {
      slot,
      coverMotif: MOTIFS[i % MOTIFS.length].id,
      coverStyle: COVER_STYLES[i % 2].id,
      coverColor: COVER_COLORS[i % COVER_COLORS.length].id,
      giftId: GIFTS[i % GIFTS.length].id,
      letter: SAMPLE_LINES[i % SAMPLE_LINES.length],
      fromName: SAMPLE_FRIENDS[i % SAMPLE_FRIENDS.length],
      anonymous: i % 5 === 4,
    });
  }
}

// ---------- events ----------
async function updateHouse(patch) {
  try {
    state.house = await store.updateHouse(state.house.id, state.token, patch);
    applyTheme(state.house.theme);
    showCustomize();
    renderHouse();
  } catch (err) {
    toast(err.message);
  }
}

document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const a = el.dataset.action;
  const f = state.flow;

  if (a === 'close-sheet') return closeSheet();
  if (a === 'page') { state.page = Number(el.dataset.page); return renderHouse(); }
  if (a === 'demo') return showDemo();
  if (a === 'journal') return showJournal();
  if (a === 'share') return showShare();
  if (a === 'customize') return showCustomize();
  if (a === 'ticket') return showTicket();
  if (a === 'village') return showVillage();
  if (a === 'music') return music.toggle();
  if (a === 'gnome') return say(gnomeLine(), 'from-roof');
  if (a === 'cat') return say('Meow~ I kept your gifts safe', 'from-door');

  if (a === 'slot') {
    const slot = Number(el.dataset.slot);
    const c = coverFor(slot);
    if (isOwner()) {
      if (!c) return toast('This door is still empty. Waiting for a friend!');
      if (!unlocked()) {
        el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
        return toast(`No peeking until Christmas! ${waitText(state.house.year, now())}`);
      }
      return openSlot(slot, el);
    }
    if (unlocked()) return toast("It's Christmas: this house is sealed");
    if (c) return toast('Someone already hid a gift here. Try another door');
    return startFlow(slot);
  }
  if (a === 'give') {
    const free = freeSlots(state.covers);
    const onPage = free.filter((s) => (PAGES.find((p) => p.id === state.page) ?? PAGES[0]).slots.includes(s));
    return startFlow(onPage[0] ?? free[0]);
  }

  // gift flow
  if (f) {
    if (a === 'cover-color') { f.coverColor = el.dataset.id; return renderFlow(); }
    if (a === 'cover-filter') { f.filter = el.dataset.id; return renderFlow(); }
    if (a === 'cover-pick') { f.coverMotif = el.dataset.motif; f.coverStyle = el.dataset.style; return renderFlow(); }
    if (a === 'gift-vibe') { f.vibe = el.dataset.id; return renderFlow(); }
    if (a === 'gift-pick') { f.giftId = el.dataset.id; return renderFlow(); }
    if (a === 'flow-back') { f.step -= 1; return renderFlow(); }
    if (a === 'flow-next') { f.step += 1; return renderFlow(); }
    if (a === 'photo-remove') { f.photo = ''; return renderFlow(); }
    if (a === 'flow-submit') return submitFlow();
  }

  if (a === 'copy-link') {
    const input = document.getElementById('share-link');
    try { await navigator.clipboard.writeText(input.value); } catch { input.select(); document.execCommand('copy'); }
    return toast('Link copied. Send it to a friend!');
  }
  if (a === 'native-share') {
    return navigator.share({ title: houseName(state.house), text: 'Pick a door in my Christmas house and hide a little gift for me!', url: shareLink(state.house.id) }).catch(() => {});
  }
  if (a === 'theme-pick') return updateHouse({ theme: el.dataset.id });
  if (a === 'shape-pick') return updateHouse({ shape: el.dataset.id });
  if (a === 'keep-ticket') {
    state.house = await store.updateHouse(state.house.id, state.token, { ticketKept: true }).catch(() => state.house);
    closeSheet();
    return toast('Ticket saved. Come back any time');
  }

  // demo
  if (a === 'as-friend') { sessionStorage.setItem('pinecone:asFriend', '1'); return route(); }
  if (a === 'as-owner') { sessionStorage.removeItem('pinecone:asFriend'); return route(); }
  if (a === 'demo-christmas') { pretendItIs(new Date(state.house?.year ?? now().getFullYear(), 11, 25, 9, 0)); return route(); }
  if (a === 'demo-dec') { pretendItIs(new Date(state.house?.year ?? now().getFullYear(), 11, 4, 20, 0)); return route(); }
  if (a === 'demo-real') { setDemoDate(null); return route(); }
  if (a === 'demo-seed') {
    try { await seedDemo(); toast('Your friends stopped by!'); } catch (err) { toast(err.message); }
    return route();
  }
  if (a === 'demo-open-all') {
    // Opens every door at once so the demo can jump to Santa's ticket. Goes through the same
    // store.markOpened as tapping a door, so the Christmas and owner checks still apply.
    try {
      for (const c of state.covers.filter((x) => !x.opened)) await store.markOpened(state.house.id, state.token, c.slot);
      sessionStorage.removeItem(`pinecone:ticketShown:${state.house.id}`);
    } catch (err) { toast(err.message); }
    closeSheet();
    return route();
  }
  if (a === 'demo-reset') {
    if (!confirm('This deletes every house and gift on this device, and it can\'t be undone. Are you sure?')) return;
    await store.resetAll();
    myHouseIds().forEach(forgetOwnerToken);
    setDemoDate(null);
    sessionStorage.clear();
    location.hash = '#/';
    return route();
  }
});

document.addEventListener('input', (e) => {
  const f = state.flow;
  if (!f) return;
  if (e.target.name === 'letter') f.letter = e.target.value;
  if (e.target.name === 'fromName') f.fromName = e.target.value;
});

document.addEventListener('change', async (e) => {
  // Home page: preview the chosen style and color right away.
  const form = e.target.closest('[data-form="create"]');
  if (form && (e.target.name === 'shape' || e.target.name === 'theme')) {
    const data = new FormData(form);
    applyTheme(data.get('theme'));
    const hero = document.getElementById('hero-roof');
    hero.className = `hero-roof shape-${data.get('shape')}`;
    hero.innerHTML = roofArt(data.get('shape'));
    return;
  }
  const f = state.flow;
  if (!f) return;
  if (e.target.name === 'anonymous') { f.anonymous = e.target.checked; return renderFlow(); }
  if (e.target.name === 'photo' && e.target.files[0]) {
    try { f.photo = await compressPhoto(e.target.files[0]); } catch (err) { toast(err.message); }
    renderFlow();
  }
});

document.addEventListener('submit', async (e) => {
  if (e.target.dataset.form !== 'create') return;
  e.preventDefault();
  const data = new FormData(e.target);
  try {
    const { house, token } = await store.createHouse({
      ownerName: data.get('ownerName'), theme: data.get('theme'), shape: data.get('shape'),
    });
    saveOwnerToken(house.id, token);
    sessionStorage.removeItem('pinecone:asFriend');
    location.hash = `#/h/${house.id}`;
    setTimeout(showShare, 400);
  } catch (err) {
    toast(err.message);
  }
});

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });

// Tick the countdown every second, and redraw the house the moment Christmas arrives.
let wasOpen = null;
setInterval(() => {
  if (!state.house || !location.hash.startsWith('#/h/')) return;
  const open = unlocked();
  if (wasOpen !== null && open !== wasOpen) route();
  wasOpen = open;
  const el = document.getElementById('countdown');
  if (el && !open) el.innerHTML = countdownInner();
}, 1000);

// See new gifts when a friend adds one and you come back to the tab.
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState !== 'visible' || !state.house || sheet.classList.contains('open')) return;
  state.covers = await store.listCovers(state.house.id);
  if (!location.hash.endsWith('/finale')) renderHouse();
});

// Gentle snow in the background.
const snow = document.getElementById('snow');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  snow.innerHTML = Array.from({ length: 36 }, () => {
    const size = 2 + Math.random() * 4;
    return `<i style="left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${8 + Math.random() * 10}s;animation-delay:-${Math.random() * 18}s;opacity:${0.35 + Math.random() * 0.5}"></i>`;
  }).join('');
}

window.addEventListener('hashchange', route);
// Keep every music button's label in step with the music.
music.onChange((on) => document.querySelectorAll('[data-music]').forEach((b) => {
  b.textContent = musicLabel(on);
  b.classList.toggle('on', on);
}));
route();
