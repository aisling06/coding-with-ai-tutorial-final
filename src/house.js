// Rules for slots and gifts. No DOM code here, so it can be tested with `node --test`.
import { SLOT_COUNT } from './calendar.js';
import { GIFTS, MOTIFS, COVER_COLORS, COVER_STYLES, THEMES, SHAPES, findById } from './catalog.js';

export const MAX_NAME = 20;
export const MAX_LETTER = 500;
export const MAX_PHOTO_CHARS = 400_000; // a compressed photo as a data URL, about 300 KB
// The only photo text we accept. The server checks the same pattern (supabase/schema.sql, add_gift).
export const PHOTO_PATTERN = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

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
export function validateHouse({ ownerName, theme, shape }) {
  const errors = [];
  if (!cleanName(ownerName)) errors.push('Give your house an owner name');
  if (!findById(THEMES, theme)) errors.push('Pick a color for your house');
  if (!findById(SHAPES, shape)) errors.push('Pick a style for your house');
  return errors;
}

// Checks a friend's gift before it is saved. Returns a list of problems (empty means OK).
export function validateGift(gift, covers = []) {
  const errors = [];
  if (!Number.isInteger(gift.slot) || gift.slot < 1 || gift.slot > SLOT_COUNT) {
    errors.push('Pick a slot first');
  } else if (covers.some((c) => c.slot === gift.slot)) {
    errors.push('Someone just took this slot. Try another one');
  }
  if (!findById(MOTIFS, gift.coverMotif)) errors.push('Pick a cover pattern');
  if (!findById(COVER_STYLES, gift.coverStyle)) errors.push('Pick a cover style');
  if (!findById(COVER_COLORS, gift.coverColor)) errors.push('Pick a cover color');
  if (!findById(GIFTS, gift.giftId)) errors.push('Pick a gift');
  const letter = String(gift.letter ?? '').trim();
  if (!letter) errors.push('Write a few words in your letter');
  if (letter.length > MAX_LETTER) errors.push(`Letters can be up to ${MAX_LETTER} characters`);
  if (!gift.anonymous && !cleanName(gift.fromName)) errors.push('Sign your name, or send it anonymously');
  if (gift.photo && (!PHOTO_PATTERN.test(String(gift.photo)) || gift.photo.length > MAX_PHOTO_CHARS)) {
    errors.push('That photo is too big. Try another one');
  }
  return errors;
}

// The name shown on a letter.
export function signature(gift) {
  return gift.anonymous ? 'A secret friend' : cleanName(gift.fromName);
}

// "Mia's" for the heading.
export function possessive(name) {
  const n = cleanName(name);
  return /s$/i.test(n) ? `${n}'` : `${n}'s`;
}

// Numbers for the finale page.
export function summarize(gifts) {
  const named = new Set(gifts.filter((g) => !g.anonymous).map((g) => cleanName(g.fromName)));
  const secret = gifts.filter((g) => g.anonymous).length;
  return { total: gifts.length, friends: named.size, secret, names: [...named] };
}
