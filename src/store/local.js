// Local backend: keeps every house and gift in this browser's localStorage.
// Good for building and demos; a link only opens on the same device. src/store/supabase.js
// has the same functions backed by a real database, so friends can open the link anywhere.
//
// Every function is async so the app code doesn't care which backend it talks to.
import { houseYear, isUnlocked } from '../calendar.js';
import { validateGift, validateHouse, cleanName } from '../house.js';

const DB_KEY = 'pinecone:db';

export function randomId(length = 8) {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

export function createLocalStore({ storage, now = () => new Date() }) {
  const load = () => {
    try {
      return JSON.parse(storage.getItem(DB_KEY)) ?? { houses: {}, gifts: {} };
    } catch {
      return { houses: {}, gifts: {} };
    }
  };
  const save = (db) => storage.setItem(DB_KEY, JSON.stringify(db));

  const publicHouse = (h) => h && {
    id: h.id, ownerName: h.ownerName, theme: h.theme, year: h.year,
    createdAt: h.createdAt, ticketKept: h.ticketKept,
  };
  const cover = (g) => ({
    slot: g.slot, coverMotif: g.coverMotif, coverStyle: g.coverStyle, coverColor: g.coverColor,
    createdAt: g.createdAt, opened: Boolean(g.openedAt),
  });
  const ownHouse = (db, id, token) => {
    const h = db.houses[id];
    if (!h || h.token !== token) throw new Error('只有小屋主人可以这样做');
    return h;
  };

  return {
    mode: 'local',

    async createHouse({ ownerName, theme }) {
      const errors = validateHouse({ ownerName, theme });
      if (errors.length) throw new Error(errors[0]);
      const db = load();
      const created = now().toISOString();
      const house = {
        id: randomId(), token: randomId(24), ownerName: cleanName(ownerName), theme,
        year: houseYear(created), createdAt: created, ticketKept: false,
      };
      db.houses[house.id] = house;
      db.gifts[house.id] = [];
      save(db);
      return { house: publicHouse(house), token: house.token };
    },

    async getHouse(id) {
      return publicHouse(load().houses[id]) ?? null;
    },

    async updateHouse(id, token, patch) {
      const db = load();
      const h = ownHouse(db, id, token);
      if ('theme' in patch) h.theme = patch.theme;
      if ('ticketKept' in patch) h.ticketKept = Boolean(patch.ticketKept);
      save(db);
      return publicHouse(h);
    },

    // What anyone with the link may see: which slots are taken and their covers, never the letters.
    async listCovers(id) {
      return (load().gifts[id] ?? []).map(cover);
    },

    async addGift(id, gift) {
      const db = load();
      const h = db.houses[id];
      if (!h) throw new Error('找不到这间小屋');
      if (isUnlocked(h.year, now())) throw new Error('圣诞节到了，小屋已经封箱啦');
      const list = db.gifts[id];
      const errors = validateGift(gift, list.map(cover));
      if (errors.length) throw new Error(errors[0]);
      const saved = {
        slot: gift.slot, coverMotif: gift.coverMotif, coverStyle: gift.coverStyle,
        coverColor: gift.coverColor, giftId: gift.giftId, letter: gift.letter.trim(),
        fromName: gift.anonymous ? '' : cleanName(gift.fromName), anonymous: Boolean(gift.anonymous),
        photo: gift.photo || '', createdAt: now().toISOString(), openedAt: null,
      };
      list.push(saved);
      save(db);
      return cover(saved);
    },

    // The whole gifts, letters included. Only the owner, and only from Christmas on.
    async openGifts(id, token) {
      const db = load();
      const h = ownHouse(db, id, token);
      if (!isUnlocked(h.year, now())) throw new Error('还没到圣诞节，再等等哦');
      return db.gifts[id].map((g) => ({ ...g, opened: Boolean(g.openedAt) }));
    },

    async markOpened(id, token, slot) {
      const db = load();
      const h = ownHouse(db, id, token);
      if (!isUnlocked(h.year, now())) throw new Error('还没到圣诞节，再等等哦');
      const g = db.gifts[id].find((x) => x.slot === slot);
      if (g && !g.openedAt) g.openedAt = now().toISOString();
      save(db);
    },

    // Demo helper: wipes every house in this browser.
    async resetAll() {
      storage.removeItem(DB_KEY);
    },
  };
}
