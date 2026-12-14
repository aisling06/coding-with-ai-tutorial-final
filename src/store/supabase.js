// Online backend: the same functions as src/store/local.js, but stored in Supabase so a
// friend can open the link on their own phone. Talks to the functions in supabase/schema.sql
// through Supabase's REST API with plain fetch (no extra library).
import { houseYear } from '../calendar.js';
import { validateGift, validateHouse, cleanName } from '../house.js';
import { randomId } from './local.js';
import { DEFAULT_SHAPE } from '../catalog.js';

export function createSupabaseStore({ url, anonKey, now = () => new Date() }) {
  async function rpc(name, args) {
    const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: {
        apikey: anonKey,
        // Older "anon" keys are JWTs (start with eyJ) and also go in Authorization.
        // Newer "sb_publishable_…" keys must only go in apikey.
        ...(anonKey.startsWith('eyJ') ? { Authorization: `Bearer ${anonKey}` } : {}),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(args),
    });
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;
    if (!res.ok) throw new Error(data?.message || 'Network hiccup. Please try again');
    return data;
  }

  return {
    mode: 'supabase',

    async createHouse({ ownerName, theme, shape = DEFAULT_SHAPE }) {
      const errors = validateHouse({ ownerName, theme, shape });
      if (errors.length) throw new Error(errors[0]);
      const token = randomId(24);
      const house = await rpc('create_house', {
        p_id: randomId(), p_owner_name: cleanName(ownerName), p_theme: theme, p_shape: shape,
        p_year: houseYear(now()), p_token: token,
      });
      return { house, token };
    },

    getHouse: (id) => rpc('get_house', { p_id: id }),

    updateHouse: (id, token, patch) => rpc('update_house', {
      p_id: id, p_token: token, p_theme: patch.theme ?? null, p_shape: patch.shape ?? null,
      p_ticket_kept: patch.ticketKept ?? null,
    }),

    listCovers: (id) => rpc('list_covers', { p_house_id: id }),

    async addGift(id, gift) {
      // The server checks the slot again, in case two friends pick it at the same moment.
      const errors = validateGift(gift);
      if (errors.length) throw new Error(errors[0]);
      return rpc('add_gift', {
        p_house_id: id, p_slot: gift.slot, p_cover_motif: gift.coverMotif,
        p_cover_style: gift.coverStyle, p_cover_color: gift.coverColor, p_gift_id: gift.giftId,
        p_letter: gift.letter, p_from_name: gift.fromName ?? '', p_anonymous: Boolean(gift.anonymous),
        p_photo: gift.photo || '',
      });
    },

    openGifts: (id, token) => rpc('open_gifts', { p_house_id: id, p_token: token }),

    markOpened: (id, token, slot) => rpc('mark_opened', { p_house_id: id, p_token: token, p_slot: slot }),
  };
}
