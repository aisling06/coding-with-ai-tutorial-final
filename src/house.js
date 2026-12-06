// Rules for slots and gifts. No DOM code here, so it can be tested with `node --test`.
import { SLOT_COUNT } from './calendar.js';
import { GIFTS, MOTIFS, COVER_COLORS, COVER_STYLES, THEMES, findById } from './catalog.js';

export const MAX_NAME = 20;
export const MAX_LETTER = 500;
export const MAX_PHOTO_CHARS = 400_000; // a compressed photo as a data URL, about 300 KB

// The house shows 25 slots on two pages, like the two halves of December.
export const PAGES = [
  { id: 1, label: '1 – 12', slots: range(1, 12) },
  { id: 2, label: '13 – 25', slots: range(13, 25) },
];

function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

export function freeSlots(covers) {
  const taken = new Set(covers.map((c) => c.slot));
  return range(1, SLOT_COUNT).filter((slot) => !taken.has(slot));
}

export function cleanName(name) {
  return String(name ?? '').trim().slice(0, MAX_NAME);
}

// Checks a house before it is created. Returns a list of problems (empty means OK).
export function validateHouse({ ownerName, theme }) {
  const errors = [];
  if (!cleanName(ownerName)) errors.push('给小屋的主人起个名字吧');
  if (!findById(THEMES, theme)) errors.push('选一个小屋颜色');
  return errors;
}

// Checks a friend's gift before it is saved. Returns a list of problems (empty means OK).
export function validateGift(gift, covers = []) {
  const errors = [];
  if (!Number.isInteger(gift.slot) || gift.slot < 1 || gift.slot > SLOT_COUNT) {
    errors.push('先挑一个格子');
  } else if (covers.some((c) => c.slot === gift.slot)) {
    errors.push('这一格刚被别人占了，换一格吧');
  }
  if (!findById(MOTIFS, gift.coverMotif)) errors.push('给格子挑一张封面');
  if (!findById(COVER_STYLES, gift.coverStyle)) errors.push('封面风格不对');
  if (!findById(COVER_COLORS, gift.coverColor)) errors.push('给封面挑个颜色');
  if (!findById(GIFTS, gift.giftId)) errors.push('挑一份礼物');
  const letter = String(gift.letter ?? '').trim();
  if (!letter) errors.push('写几句祝福吧');
  if (letter.length > MAX_LETTER) errors.push(`信最多 ${MAX_LETTER} 个字`);
  if (!gift.anonymous && !cleanName(gift.fromName)) errors.push('署个名，或者选择匿名');
  if (gift.photo && (!String(gift.photo).startsWith('data:image/') || gift.photo.length > MAX_PHOTO_CHARS)) {
    errors.push('照片太大了，换一张试试');
  }
  return errors;
}

// The name shown on a letter.
export function signature(gift) {
  return gift.anonymous ? '一位神秘的朋友' : cleanName(gift.fromName);
}

// Numbers for the finale page.
export function summarize(gifts) {
  const named = new Set(gifts.filter((g) => !g.anonymous).map((g) => cleanName(g.fromName)));
  const secret = gifts.filter((g) => g.anonymous).length;
  return { total: gifts.length, friends: named.size, secret, names: [...named] };
}
