// The app: screens, the gift flow, opening gifts and the easter eggs.
// Pages are picked by the URL hash:  #/  (home)   #/h/<id>  (a house)   #/h/<id>/finale
import { THEMES, COVER_COLORS, COVER_STYLES, MOTIFS, GIFTS, DEFAULT_THEME, findById } from './catalog.js';
import { countdown, waitText, isUnlocked, formatShortDate, SLOT_COUNT } from './calendar.js';
import { PAGES, freeSlots, validateGift, signature, summarize, MAX_LETTER, MAX_NAME } from './house.js';
import { giftArt, motifArt, roofArt, gnomeArt, catArt, santaArt, envelopeArt } from './art.js';
import { store, ownerToken, saveOwnerToken, myHouseIds, forgetOwnerToken } from './store/index.js';
import { now, demoDate, pretendItIs, setDemoDate } from './clock.js';
import { compressPhoto } from './photo.js';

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
  route: '',
};

// ---------- small helpers ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const asFriend = () => sessionStorage.getItem('pinecone:asFriend') === '1';
const isOwner = () => Boolean(state.token) && !asFriend();
const unlocked = () => state.house && isUnlocked(state.house.year, now());
const coverFor = (slot) => state.covers.find((c) => c.slot === slot);
const giftFor = (slot) => state.gifts.find((g) => g.slot === slot);
const shareLink = (id) => `${location.origin}${location.pathname}#/h/${id}`;

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function applyTheme(themeId) {
  const t = findById(THEMES, themeId) ?? findById(THEMES, DEFAULT_THEME);
  const root = document.documentElement.style;
  root.setProperty('--bg', t.bg);
  root.setProperty('--bg2', t.bg2);
  root.setProperty('--roof', t.roof);
  root.setProperty('--wall', t.wall);
  root.setProperty('--cellA', t.cellA);
  root.setProperty('--cellB', t.cellB);
  root.setProperty('--cellC', t.cellC);
  root.setProperty('--accent', t.accent);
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
        ${state.house && isOwner() ? `<button class="link" data-action="journal">手记</button>` : ''}
        <a class="link" href="#/">我的小屋</a>
        <button class="link" data-action="demo">演示</button>
      </nav>
    </header>`;
}

// ---------- routing ----------
async function route() {
  closeSheet();
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  state.route = parts.join('/');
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

// ---------- home: make a house, or go back to yours ----------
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
        <div class="hero-roof">${roofArt()}</div>
        <p class="eyebrow">Pinecone Cottage · 松果小屋</p>
        <h1>一间可以收礼物的<br>圣诞小屋</h1>
        <p class="lede">盖一间有 25 个小格子的小屋，把链接发给朋友。<br>每位朋友挑一格，藏一份礼物和一封信。<br>圣诞节那天，一格一格拆开。</p>
      </div>

      ${mine.length ? `
        <section class="card">
          <h2>我的小屋</h2>
          <ul class="my-houses">
            ${mine.map((h) => `<li><a href="#/h/${esc(h.id)}"><span class="swatch" style="background:${findById(THEMES, h.theme)?.bg}"></span>${esc(h.ownerName)} 的小屋<span class="arrow">→</span></a></li>`).join('')}
          </ul>
        </section>` : ''}

      <form class="card create" data-form="create">
        <h2>${mine.length ? '再盖一间' : '盖一间小屋'}</h2>
        <label class="field">
          <span>小屋主人的名字</span>
          <input name="ownerName" maxlength="${MAX_NAME}" placeholder="比如：小松果" autocomplete="off" required>
        </label>
        <fieldset class="field">
          <legend>小屋的颜色</legend>
          <div class="themes">
            ${THEMES.map((t, i) => `
              <label class="theme-pick">
                <input type="radio" name="theme" value="${t.id}" ${i === 0 ? 'checked' : ''}>
                <span class="theme-dot" style="--a:${t.bg};--b:${t.roof}"></span>
                <span>${t.name}</span>
              </label>`).join('')}
          </div>
        </fieldset>
        <button class="btn primary" type="submit">盖好了，开始收礼物 →</button>
      </form>
      ${store.mode === 'local' ? `<p class="fine">本地模式：小屋存在这台设备的浏览器里。要让朋友在自己手机上打开链接，请按 README 连上 Supabase。</p>` : ''}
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
      <button class="slot empty tint-${tint}${wide}" data-action="slot" data-slot="${slot}" aria-label="第 ${slot} 格，空">
        <span class="num">${slot}</span>
        ${canAdd ? '<span class="plus">+</span>' : ''}
      </button>`;
  }
  const g = giftFor(slot);
  if (c.opened && g) {
    return `
      <button class="slot opened${wide}" data-action="slot" data-slot="${slot}" aria-label="第 ${slot} 格，已拆：${esc(findById(GIFTS, g.giftId)?.name)}">
        <span class="num small">${slot}</span>
        <span class="gift-mini">${giftArt(g.giftId)}</span>
      </button>`;
  }
  const color = findById(COVER_COLORS, c.coverColor) ?? COVER_COLORS[0];
  const ready = isOwner() && unlocked();
  return `
    <button class="slot covered${wide}${ready ? ' ready' : ''}" data-action="slot" data-slot="${slot}"
      style="--cover:${color.fill};--line:${color.line}" aria-label="第 ${slot} 格，已经有礼物">
      <span class="door"></span>
      <span class="motif">${motifArt(c.coverMotif, c.coverStyle, color.line)}</span>
      <span class="num small">${slot}</span>
      ${ready ? '<span class="ribbon">拆</span>' : ''}
    </button>`;
}

function countdownHTML() {
  if (unlocked()) return `<p class="subtitle script">Merry Christmas</p>`;
  const t = countdown(state.house.year, now());
  return `<p class="countdown" id="countdown"><b>${t.days}</b>天 <b>${pad(t.hours)}</b>时 <b>${pad(t.minutes)}</b>分 <b>${pad(t.seconds)}</b>秒</p>`;
}

function renderHouse() {
  if (!state.house) {
    app.innerHTML = `${topbar()}<main class="home"><section class="card center"><h2>找不到这间小屋</h2><p class="lede">链接可能不完整，或者小屋在另一台设备上。</p><a class="btn primary" href="#/">盖一间自己的小屋</a></section></main>`;
    return;
  }
  const h = state.house;
  const open = unlocked();
  const owner = isOwner();
  const total = state.covers.length;
  const openedCount = state.covers.filter((c) => c.opened).length;
  const allOpened = owner && open && total > 0 && openedCount === total;
  const page = PAGES.find((p) => p.id === state.page) ?? PAGES[0];
  const showGnome = open || total >= 5;

  let status;
  if (open) status = owner ? `已拆 <b>${openedCount}</b> / ${total} 份礼物` : `${esc(h.ownerName)} 收到了 <b>${total}</b> 份礼物`;
  else status = `已收到 <b>${total}</b> 份礼物 <span class="dot">·</span> 共 ${SLOT_COUNT} 格`;

  let primary;
  if (owner && !open) primary = `<button class="btn primary" data-action="share">${total ? '再邀请一位朋友' : '邀请第一位朋友'}</button>`;
  else if (owner && allOpened) primary = `<button class="btn primary" data-action="ticket">查看我的终章门票</button>`;
  else if (owner && open) primary = total ? `<p class="hint">轻点封面，拆开朋友的礼物</p>` : `<p class="hint">今年的小屋空空的，明年早点邀请朋友吧</p>`;
  else if (!open) primary = freeSlots(state.covers).length
    ? `<button class="btn primary" data-action="give">挑一格，藏一份心意</button>`
    : `<p class="hint">25 格都被填满啦</p>`;
  else primary = `<p class="hint">圣诞节到了，小屋已经封箱</p>`;

  const secondary = owner
    ? `<button class="btn ghost" data-action="theme">换个颜色</button>`
    : `<a class="btn ghost" href="#/">我也要一间小屋</a>`;

  app.innerHTML = `
    ${topbar()}
    ${asFriend() && state.token ? `<div class="banner">你正以朋友的身份看自己的小屋 · <button class="link" data-action="as-owner">回到主人视角</button></div>` : ''}
    <main class="house-screen">
      <h1 class="house-title">${esc(h.ownerName)}<span>的小屋</span></h1>
      ${countdownHTML()}

      <div class="cottage ${open ? 'is-open' : ''}">
        <div class="roof">
          ${roofArt({ smoke: true })}
          ${showGnome ? `<button class="gnome" data-action="gnome" aria-label="屋顶上的小客人">${gnomeArt()}</button>` : ''}
        </div>
        <div class="wall">
          <div class="grid page-${page.id}">
            ${page.slots.map(slotHTML).join('')}
          </div>
        </div>
        <div class="doorstep">
          ${open ? `<button class="cat" data-action="cat" aria-label="门口的小猫">${catArt()}</button>` : ''}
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

// ---------- friend: pick a slot → cover → gift → letter ----------
function startFlow(slot) {
  state.flow = {
    step: 1, slot, coverMotif: MOTIFS[0].id, coverStyle: 'color', coverColor: 'red',
    filter: 'all', giftId: null, letter: '', fromName: '', anonymous: false, photo: '',
  };
  renderFlow();
}

function flowHeader(title) {
  const f = state.flow;
  return `
    <div class="flow-head">
      <span class="step">第 ${f.slot} 格 · ${f.step}/3</span>
      <h2>${title}</h2>
      <button class="x" data-action="close-sheet" aria-label="关闭">×</button>
    </div>`;
}

function renderFlow() {
  const f = state.flow;
  if (!f) return;
  const color = findById(COVER_COLORS, f.coverColor);
  if (f.step === 1) {
    const options = MOTIFS.flatMap((m) => COVER_STYLES.map((s) => ({ motif: m.id, style: s.id, name: m.name })))
      .filter((o) => f.filter === 'all' || o.style === f.filter);
    openSheet(`
      ${flowHeader('给这格挑张封面')}
      <div class="cover-preview" style="--cover:${color.fill};--line:${color.line}">
        <span class="big-num">${f.slot}</span>
        ${motifArt(f.coverMotif, f.coverStyle, color.line)}
      </div>
      <p class="caption">${esc(findById(MOTIFS, f.coverMotif).name)} · ${esc(findById(COVER_STYLES, f.coverStyle).name)}</p>
      <div class="colors">
        ${COVER_COLORS.map((c) => `<button class="color-dot ${c.id === f.coverColor ? 'on' : ''}" style="background:${c.fill}" data-action="cover-color" data-id="${c.id}" aria-label="${c.name}"></button>`).join('')}
      </div>
      <div class="tabs">
        ${[{ id: 'all', name: '全部' }, ...COVER_STYLES].map((t) => `<button class="${t.id === f.filter ? 'on' : ''}" data-action="cover-filter" data-id="${t.id}">${t.name}</button>`).join('')}
      </div>
      <div class="cover-grid">
        ${options.map((o) => `
          <button class="cover-opt ${o.motif === f.coverMotif && o.style === f.coverStyle ? 'on' : ''}" style="--cover:${color.fill};--line:${color.line}"
            data-action="cover-pick" data-motif="${o.motif}" data-style="${o.style}" aria-label="${o.name}">
            ${motifArt(o.motif, o.style, color.line)}
          </button>`).join('')}
      </div>
      <div class="flow-nav">
        <button class="btn ghost" data-action="close-sheet">‹ 换格子</button>
        <button class="btn primary" data-action="flow-next">下一步 · 挑心意 →</button>
      </div>`, 'flow');
  } else if (f.step === 2) {
    openSheet(`
      ${flowHeader(`你想送 ${esc(state.house.ownerName)} 哪一件？`)}
      <div class="shelf">
        ${GIFTS.map((g) => `
          <button class="shelf-item ${g.id === f.giftId ? 'on' : ''}" data-action="gift-pick" data-id="${g.id}">
            ${giftArt(g.id)}<span>${g.name}</span>
          </button>`).join('')}
      </div>
      <div class="flow-nav">
        <button class="btn ghost" data-action="flow-back">‹ 上一步</button>
        <button class="btn primary" data-action="flow-next" ${f.giftId ? '' : 'disabled'}>下一步 · 写信 →</button>
      </div>`, 'flow');
  } else if (f.step === 3) {
    openSheet(`
      ${flowHeader('写一封信，夹进礼物里')}
      <div class="letter paper">
        <p class="date">${now().getFullYear()}.${pad(now().getMonth() + 1)}.${pad(now().getDate())}</p>
        <p class="dear">Dear ${esc(state.house.ownerName)},</p>
        <textarea name="letter" maxlength="${MAX_LETTER}" rows="6" placeholder="写下你想送给 TA 的圣诞祝福……">${esc(f.letter)}</textarea>
        <div class="sign">
          <span>Love,</span>
          <input name="fromName" maxlength="${MAX_NAME}" placeholder="你的名字" value="${esc(f.fromName)}" ${f.anonymous ? 'disabled' : ''}>
        </div>
        <label class="check"><input type="checkbox" name="anonymous" ${f.anonymous ? 'checked' : ''}> 匿名送出，让 TA 猜猜是谁</label>
        <label class="polaroid ${f.photo ? 'has' : ''}">
          ${f.photo ? `<img src="${f.photo}" alt="附上的照片">` : '<span>＋ 夹一张合照</span>'}
          <input type="file" name="photo" accept="image/*" hidden>
        </label>
        ${f.photo ? '<button class="link small" data-action="photo-remove">去掉照片</button>' : ''}
      </div>
      <div class="flow-nav">
        <button class="btn ghost" data-action="flow-back">‹ 上一步</button>
        <button class="btn primary" data-action="flow-submit">封进小屋 ✉</button>
      </div>`, 'flow');
  } else {
    openSheet(`
      <div class="done">
        <div class="done-envelope">${envelopeArt()}</div>
        <h2>心意藏好啦</h2>
        <p>它在第 ${f.slot} 格里，封面是${esc(findById(MOTIFS, f.coverMotif).name)}。<br>圣诞节那天，${esc(state.house.ownerName)} 才能拆开。</p>
        <div class="flow-nav">
          <button class="btn ghost" data-action="close-sheet">回到小屋</button>
          <a class="btn primary" href="#/">我也要一间小屋</a>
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
      <button class="x" data-action="close-sheet" aria-label="关闭">×</button>
      <p class="step">第 ${g.slot} 格</p>
      <div class="reveal-gift">${giftArt(g.giftId)}</div>
      <h2>${esc(gift?.name)}</h2>
      <div class="letter paper read">
        <p class="date">${formatShortDate(g.createdAt)}</p>
        <p class="dear">Dear ${esc(state.house.ownerName)},</p>
        <p class="body">${esc(g.letter).replace(/\n/g, '<br>')}</p>
        <p class="sign"><span>Love,</span> ${esc(signature(g))}</p>
        ${g.photo ? `<div class="polaroid has static"><img src="${g.photo}" alt="朋友夹在信里的照片"></div>` : ''}
      </div>
      <button class="btn primary" data-action="close-sheet">收下 ♥</button>
    </div>`, 'reveal-sheet');
}

// ---------- owner: invite, theme, journal ----------
function showShare() {
  const link = shareLink(state.house.id);
  openSheet(`
    <div class="flow-head"><h2>把小屋链接发给朋友</h2><button class="x" data-action="close-sheet" aria-label="关闭">×</button></div>
    <p class="lede">朋友打开链接，就能挑一格藏礼物。他们看不到别人写的信，你也要等到圣诞节才能拆。</p>
    <div class="link-box"><input readonly value="${esc(link)}" id="share-link"></div>
    <div class="flow-nav">
      ${navigator.share ? '<button class="btn ghost" data-action="native-share">用其他 App 分享</button>' : ''}
      <button class="btn primary" data-action="copy-link">复制链接</button>
    </div>
    ${store.mode === 'local' ? '<p class="fine">现在是本地模式：这个链接只能在这台设备、这个浏览器里打开。想试试朋友视角，点右上角「演示」→「以朋友身份看」。</p>' : ''}`);
}

function showThemes() {
  openSheet(`
    <div class="flow-head"><h2>换个颜色</h2><button class="x" data-action="close-sheet" aria-label="关闭">×</button></div>
    <div class="themes big">
      ${THEMES.map((t) => `
        <button class="theme-pick ${t.id === state.house.theme ? 'on' : ''}" data-action="theme-pick" data-id="${t.id}">
          <span class="theme-dot" style="--a:${t.bg};--b:${t.roof}"></span><span>${t.name}</span>
        </button>`).join('')}
    </div>`);
}

function showJournal() {
  const open = unlocked();
  const rows = [...state.covers].sort((a, b) => a.createdAt.localeCompare(b.createdAt)).map((c) => {
    const g = giftFor(c.slot);
    const text = open && g
      ? `<b>${esc(signature(g))}</b> 在第 ${c.slot} 格送了${esc(findById(GIFTS, g.giftId)?.name)}`
      : `有人在第 ${c.slot} 格藏了一份心意`;
    return `<li><span class="when">${formatShortDate(c.createdAt)}</span><span>${text}</span></li>`;
  });
  openSheet(`
    <div class="flow-head"><h2>小屋手记</h2><button class="x" data-action="close-sheet" aria-label="关闭">×</button></div>
    ${rows.length ? `<ol class="journal">${rows.join('')}</ol>` : '<p class="lede">还没有人来过。把链接发给朋友吧。</p>'}
    ${open ? '' : '<p class="fine">圣诞节前不会显示是谁送的，留点惊喜。</p>'}`);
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
  if (unlocked()) return '圣诞快乐！快去拆礼物吧';
  const lines = [`${waitText(state.house.year, now())}，再忍忍`, '嘘……我在帮你看着礼物', `屋里已经藏了 ${state.covers.length} 份礼物`];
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
          <p>圣诞老人邀请你，来看今年的最后一章。</p>
          <p class="script">Santa</p>
        </div>
        <div class="ticket-stub">
          <span>ADMIT</span><b>ONE</b><span>DEC</span><b>25</b><span class="barcode"></span>
        </div>
      </div>
      <p class="caption">今年你收到了 ${s.total} 份心意</p>
      <a class="btn primary" href="#/h/${esc(state.house.id)}/finale">进入终章 →</a>
      <button class="link" data-action="keep-ticket">先收好门票</button>
    </div>`, 'ticket-sheet');
}

function renderFinale() {
  const h = state.house;
  if (!h || !isOwner() || !unlocked()) {
    location.hash = h ? `#/h/${h.id}` : '#/';
    return;
  }
  const s = summarize(state.gifts);
  app.innerHTML = `
    ${topbar()}
    <main class="finale">
      <p class="eyebrow">The Christmas Finale</p>
      <h1>${esc(h.ownerName)}，圣诞快乐</h1>
      <div class="letter paper read santa-letter">
        <div class="santa small">${santaArt()}</div>
        <p class="dear">亲爱的 ${esc(h.ownerName)}：</p>
        <p class="body">今年冬天，${s.friends ? `有 ${s.friends} 位朋友` : '有朋友'}${s.secret ? `，还有 ${s.secret} 位不肯留名的神秘人，` : ''}一共往你的小屋里藏了 <b>${s.total}</b> 份心意。</p>
        <p class="body">我替你一格一格看过了：每一份都包得很认真。小屋会一直留着，明年冬天，记得再把灯点亮。</p>
        <p class="sign"><span>Love,</span> Santa</p>
      </div>
      ${s.names.length ? `<div class="names">${s.names.map((n) => `<span>${esc(n)}</span>`).join('')}${s.secret ? `<span>神秘人 ×${s.secret}</span>` : ''}</div>` : ''}
      <div class="collage">${state.gifts.map((g) => `<span>${giftArt(g.giftId)}</span>`).join('')}</div>
      <a class="btn primary" href="#/h/${esc(h.id)}">回到小屋</a>
    </main>`;
}

// ---------- demo panel ----------
function showDemo() {
  const fake = demoDate();
  const h = state.house;
  const canSeed = h && !unlocked() && store.mode === 'local';
  openSheet(`
    <div class="flow-head"><h2>演示控制</h2><button class="x" data-action="close-sheet" aria-label="关闭">×</button></div>
    <p class="fine">后端：<b>${store.mode === 'local' ? '本地（这个浏览器）' : 'Supabase（在线）'}</b> · 现在：<b>${now().toLocaleString('zh-CN', { hour12: false })}</b>${fake ? '（假装的）' : ''}</p>
    <div class="demo-list">
      ${store.mode === 'local' ? `
        <button class="btn ghost" data-action="demo-christmas">假装今天是 12 月 25 日</button>
        <button class="btn ghost" data-action="demo-dec">假装今天是 12 月 4 日</button>
        ${fake ? '<button class="btn ghost" data-action="demo-real">回到真实时间</button>' : ''}` : '<p class="fine">在线模式下，服务器按真实时间判断能不能拆。</p>'}
      ${h && state.token ? `<button class="btn ghost" data-action="${asFriend() ? 'as-owner' : 'as-friend'}">${asFriend() ? '回到主人视角' : '以朋友身份看'}</button>` : ''}
      ${canSeed ? '<button class="btn ghost" data-action="demo-seed">让「朋友们」填满 24 格</button>' : ''}
      ${store.mode === 'local' ? '<button class="btn danger" data-action="demo-reset">清空这台设备上的所有小屋</button>' : ''}
    </div>`);
}

const SAMPLE_FRIENDS = ['小林', '阿柚', 'Mia', '桃桃', 'Leo', '豆豆', '小满', 'Chloe'];
const SAMPLE_LINES = [
  '圣诞快乐！希望新的一年，你每天都能喝到刚刚好温度的热可可。',
  '谢谢你今年陪我走过那么多路。这份小礼物，配你的围巾刚好。',
  '猜猜我是谁？提示：我们一起在图书馆熬过夜。',
  '愿你的冬天有雪、有灯、有很多很多拥抱。',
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
  if (a === 'theme') return showThemes();
  if (a === 'ticket') return showTicket();
  if (a === 'gnome') return say(gnomeLine(), 'from-roof');
  if (a === 'cat') return say('喵～礼物都帮你守着呢', 'from-door');

  if (a === 'slot') {
    const slot = Number(el.dataset.slot);
    const c = coverFor(slot);
    if (isOwner()) {
      if (!c) return toast('这一格还空着，等朋友来填');
      if (!unlocked()) {
        el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
        return toast(`圣诞节才能拆哦，${waitText(state.house.year, now())}`);
      }
      return openSlot(slot, el);
    }
    if (unlocked()) return toast('圣诞节到了，小屋已经封箱啦');
    if (c) return toast('这一格已经有人藏了心意，换一格吧');
    return startFlow(slot);
  }
  if (a === 'give') {
    const free = freeSlots(state.covers);
    const onPage = free.filter((s) => (PAGES.find((p) => p.id === state.page) ?? PAGES[0]).slots.includes(s));
    return startFlow((onPage[0] ?? free[0]));
  }

  // gift flow
  if (f) {
    if (a === 'cover-color') { f.coverColor = el.dataset.id; return renderFlow(); }
    if (a === 'cover-filter') { f.filter = el.dataset.id; return renderFlow(); }
    if (a === 'cover-pick') { f.coverMotif = el.dataset.motif; f.coverStyle = el.dataset.style; return renderFlow(); }
    if (a === 'gift-pick') { f.giftId = el.dataset.id; return renderFlow(); }
    if (a === 'flow-back') { f.step -= 1; return renderFlow(); }
    if (a === 'flow-next') { f.step += 1; return renderFlow(); }
    if (a === 'photo-remove') { f.photo = ''; return renderFlow(); }
    if (a === 'flow-submit') return submitFlow();
  }

  if (a === 'copy-link') {
    const input = document.getElementById('share-link');
    try { await navigator.clipboard.writeText(input.value); } catch { input.select(); document.execCommand('copy'); }
    return toast('链接复制好了，发给朋友吧');
  }
  if (a === 'native-share') {
    return navigator.share({ title: `${state.house.ownerName} 的圣诞小屋`, text: '来我的小屋挑一格，藏一份圣诞心意吧', url: shareLink(state.house.id) }).catch(() => {});
  }
  if (a === 'theme-pick') {
    try {
      state.house = await store.updateHouse(state.house.id, state.token, { theme: el.dataset.id });
      applyTheme(state.house.theme);
      showThemes();
      renderHouse();
    } catch (err) { toast(err.message); }
    return;
  }
  if (a === 'keep-ticket') {
    state.house = await store.updateHouse(state.house.id, state.token, { ticketKept: true }).catch(() => state.house);
    closeSheet();
    return toast('门票收好了，随时可以回来看');
  }

  // demo
  if (a === 'as-friend') { sessionStorage.setItem('pinecone:asFriend', '1'); return route(); }
  if (a === 'as-owner') { sessionStorage.removeItem('pinecone:asFriend'); return route(); }
  if (a === 'demo-christmas') { pretendItIs(new Date(state.house?.year ?? now().getFullYear(), 11, 25, 9, 0)); return route(); }
  if (a === 'demo-dec') { pretendItIs(new Date(state.house?.year ?? now().getFullYear(), 11, 4, 20, 0)); return route(); }
  if (a === 'demo-real') { setDemoDate(null); return route(); }
  if (a === 'demo-seed') {
    try { await seedDemo(); toast('朋友们都来过啦'); } catch (err) { toast(err.message); }
    return route();
  }
  if (a === 'demo-reset') {
    if (!confirm('这会删掉这台设备上所有小屋和礼物，而且不能恢复。确定吗？')) return;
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
    const { house, token } = await store.createHouse({ ownerName: data.get('ownerName'), theme: data.get('theme') });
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
  if (el && !open) {
    const t = countdown(state.house.year, now());
    el.innerHTML = `<b>${t.days}</b>天 <b>${pad(t.hours)}</b>时 <b>${pad(t.minutes)}</b>分 <b>${pad(t.seconds)}</b>秒`;
  }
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
route();
