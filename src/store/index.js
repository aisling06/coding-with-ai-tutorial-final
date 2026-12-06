// Picks the backend from src/config.js and remembers which houses this browser owns.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config.js';
import { createLocalStore } from './local.js';
import { createSupabaseStore } from './supabase.js';
import { now } from '../clock.js';

export const store = SUPABASE_URL && SUPABASE_ANON_KEY
  ? createSupabaseStore({ url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY, now })
  : createLocalStore({ storage: localStorage, now });

// The owner token is the "key" to a house. It never goes into the share link,
// only into this browser, so whoever made the house is the only one who can open it.
const KEYS = 'pinecone:keys';

function readKeys() {
  try {
    return JSON.parse(localStorage.getItem(KEYS)) ?? {};
  } catch {
    return {};
  }
}

export function ownerToken(houseId) {
  return readKeys()[houseId] ?? null;
}

export function saveOwnerToken(houseId, token) {
  localStorage.setItem(KEYS, JSON.stringify({ ...readKeys(), [houseId]: token }));
}

export function forgetOwnerToken(houseId) {
  const keys = readKeys();
  delete keys[houseId];
  localStorage.setItem(KEYS, JSON.stringify(keys));
}

export function myHouseIds() {
  return Object.keys(readKeys());
}
