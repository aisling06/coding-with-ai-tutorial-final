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
  letter: '圣诞快乐', fromName: '小林', anonymous: false, ...extra,
});

test('friends see covers but never letters', async () => {
  const { store } = setup(new Date(2026, 11, 6));
  const { house } = await store.createHouse({ ownerName: '小松果', theme: 'pine' });
  await store.addGift(house.id, gift(4));
  const covers = await store.listCovers(house.id);
  assert.equal(covers.length, 1);
  assert.equal(covers[0].slot, 4);
  assert.equal('letter' in covers[0], false);
  assert.equal('fromName' in covers[0], false);
});

test('two gifts cannot share a slot', async () => {
  const { store } = setup(new Date(2026, 11, 6));
  const { house } = await store.createHouse({ ownerName: '小松果', theme: 'pine' });
  await store.addGift(house.id, gift(4));
  await assert.rejects(store.addGift(house.id, gift(4)), /占了/);
});

test('gifts stay locked until Christmas, even for the owner', async () => {
  const { store, clock } = setup(new Date(2026, 11, 6));
  const { house, token } = await store.createHouse({ ownerName: '小松果', theme: 'pine' });
  await store.addGift(house.id, gift(1));
  await assert.rejects(store.openGifts(house.id, token), /还没到/);
  clock.t = new Date(2026, 11, 25, 8);
  const gifts = await store.openGifts(house.id, token);
  assert.equal(gifts[0].letter, '圣诞快乐');
});

test('only the owner token opens gifts', async () => {
  const { store, clock } = setup(new Date(2026, 11, 6));
  const { house } = await store.createHouse({ ownerName: '小松果', theme: 'pine' });
  clock.t = new Date(2026, 11, 25, 8);
  await assert.rejects(store.openGifts(house.id, 'wrong-token'), /主人/);
});

test('no new gifts once the box is sealed on Christmas', async () => {
  const { store, clock } = setup(new Date(2026, 11, 6));
  const { house } = await store.createHouse({ ownerName: '小松果', theme: 'pine' });
  clock.t = new Date(2026, 11, 25, 0, 0, 1);
  await assert.rejects(store.addGift(house.id, gift(2)), /封箱/);
});

test('opening a gift is remembered', async () => {
  const { store, clock } = setup(new Date(2026, 11, 6));
  const { house, token } = await store.createHouse({ ownerName: '小松果', theme: 'pine' });
  await store.addGift(house.id, gift(7, { anonymous: true, fromName: '' }));
  clock.t = new Date(2026, 11, 25, 9);
  await store.markOpened(house.id, token, 7);
  const [c] = await store.listCovers(house.id);
  assert.equal(c.opened, true);
});
