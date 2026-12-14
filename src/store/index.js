// Picks the backend and remembers which houses this browser owns.
//   - Online (Supabase) when src/config.js has a URL and key.
//   - Local demo mode when the keys are empty, or when the page address has ?demo
//     (e.g. http://localhost:8000/?demo). Demo mode keeps everything in this browser and lets
//     the Demo panel pretend it's Christmas; the online server always uses the real date.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config.js';
import { createLocalStore } from './local.js';
import { createSupabaseStore } from './supabase.js';
import { now, setDemoDate } from '../clock.js';

const wantsDemo = new URLSearchParams(location.search).has('demo');
const online = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY) && !wantsDemo;

export const store = online
  ? createSupabaseStore({ url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY, now })
  : createLocalStore({ storage: localStorage, now });

// A pretend date only makes sense in demo mode.
if (online) setDemoDate(null);

// The owner token is the "key" to a house. It never goes into the share link,
// only into this browser, so whoever made the house is the only one who can open it.
// Demo houses and online houses keep separate keys so one mode never lists the other's houses.
const KEYS = online ? 'pinecone:keys' : 'pinecone:demoKeys';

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
