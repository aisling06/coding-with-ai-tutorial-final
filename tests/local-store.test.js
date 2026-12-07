import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLocalStore } from '../src/store/local.js';

// A fake localStorage and a clock we control.
function setup(start) {
  const data = new Map();
  const storage = {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: (k) => data.delete(k),
  };
  const clock = { t: start };
  const store = createLocalStore({ storage, now: () => new Date(clock.t) });
  return { store, clock };
}

const gift = (slot, extra = {}) => ({
  slot, coverMotif: 'star', coverStyle: 'line', coverColor: 'green', giftId: 'book',
  letter: 'Merry Christmas!', fromName: 'Leo', anonymous: false, ...extra,
});

test('friends see covers but never letters', async () => {
  const { store } = setup(new Date(2026, 11, 6));
  const { house } = await store.createHouse({ ownerName: 'Mia', theme: 'pine' });
  await store.addGift(house.id, gift(4));
  const covers = await store.listCovers(house.id);
  assert.equal(covers.length, 1);
  assert.equal(covers[0].slot, 4);
  assert.equal('letter' in covers[0], false);
  assert.equal('fromName' in covers[0], false);
});

test('two gifts cannot share a slot', async () => {
  const { store } = setup(new Date(2026, 11, 6));
  const { house } = await store.createHouse({ ownerName: 'Mia', theme: 'pine' });
  await store.addGift(house.id, gift(4));
  await assert.rejects(store.addGift(house.id, gift(4)), /took this slot/);
});

test('gifts stay locked until Christmas, even for the owner', async () => {
  const { store, clock } = setup(new Date(2026, 11, 6));
  const { house, token } = await store.createHouse({ ownerName: 'Mia', theme: 'pine' });
  await store.addGift(house.id, gift(1));
  await assert.rejects(store.openGifts(house.id, token), /Not Christmas yet/);
  clock.t = new Date(2026, 11, 25, 8);
  const gifts = await store.openGifts(house.id, token);
  assert.equal(gifts[0].letter, 'Merry Christmas!');
});

test('only the owner token opens gifts', async () => {
  const { store, clock } = setup(new Date(2026, 11, 6));
  const { house } = await store.createHouse({ ownerName: 'Mia', theme: 'pine' });
  clock.t = new Date(2026, 11, 25, 8);
  await assert.rejects(store.openGifts(house.id, 'wrong-token'), /Only the owner/);
});

test('no new gifts once the box is sealed on Christmas', async () => {
  const { store, clock } = setup(new Date(2026, 11, 6));
  const { house } = await store.createHouse({ ownerName: 'Mia', theme: 'pine' });
  clock.t = new Date(2026, 11, 25, 0, 0, 1);
  await assert.rejects(store.addGift(house.id, gift(2)), /sealed/);
});

test('opening a gift is remembered', async () => {
  const { store, clock } = setup(new Date(2026, 11, 6));
  const { house, token } = await store.createHouse({ ownerName: 'Mia', theme: 'pine' });
  await store.addGift(house.id, gift(7, { anonymous: true, fromName: '' }));
  clock.t = new Date(2026, 11, 25, 9);
  await store.markOpened(house.id, token, 7);
  const [c] = await store.listCovers(house.id);
  assert.equal(c.opened, true);
});

test('a house keeps its style, and the owner can change it', async () => {
  const { store } = setup(new Date(2026, 11, 6));
  const { house, token } = await store.createHouse({ ownerName: 'Mia', theme: 'sage', shape: 'gingerbread' });
  assert.equal((await store.getHouse(house.id)).shape, 'gingerbread');
  await store.updateHouse(house.id, token, { shape: 'castle' });
  assert.equal((await store.getHouse(house.id)).shape, 'castle');
  await assert.rejects(store.updateHouse(house.id, 'wrong-token', { shape: 'cabin' }), /Only the owner/);
});

test('houses saved before styles existed show up as cottages', async () => {
  const { store } = setup(new Date(2026, 11, 6));
  const { house } = await store.createHouse({ ownerName: 'Mia', theme: 'pine' });
  assert.equal(house.shape, 'cottage');
});
