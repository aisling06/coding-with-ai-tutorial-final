import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAGES, freeSlots, validateGift, validateHouse, signature, summarize } from '../src/house.js';

const good = {
  slot: 3, coverMotif: 'holly', coverStyle: 'color', coverColor: 'red',
  giftId: 'cocoa', letter: '圣诞快乐', fromName: '阿柚', anonymous: false, photo: '',
};

test('the two pages cover slots 1 to 25 exactly once', () => {
  const all = PAGES.flatMap((p) => p.slots);
  assert.deepEqual(all, Array.from({ length: 25 }, (_, i) => i + 1));
});

test('freeSlots skips taken slots', () => {
  const free = freeSlots([{ slot: 1 }, { slot: 25 }]);
  assert.equal(free.length, 23);
  assert.ok(!free.includes(1) && !free.includes(25));
});

test('a complete gift is valid', () => {
  assert.deepEqual(validateGift(good), []);
});

test('a taken slot is rejected', () => {
  assert.match(validateGift(good, [{ slot: 3 }])[0], /占了/);
});

test('missing pieces are reported', () => {
  assert.ok(validateGift({ ...good, giftId: 'pony' }).length > 0);
  assert.ok(validateGift({ ...good, coverMotif: '' }).length > 0);
  assert.ok(validateGift({ ...good, letter: '   ' }).length > 0);
  assert.ok(validateGift({ ...good, slot: 26 }).length > 0);
});

test('you need a name unless you send it anonymously', () => {
  assert.ok(validateGift({ ...good, fromName: '' }).length > 0);
  assert.deepEqual(validateGift({ ...good, fromName: '', anonymous: true }), []);
});

test('photos must be image data URLs', () => {
  assert.ok(validateGift({ ...good, photo: 'https://example.com/x.jpg' }).length > 0);
  assert.deepEqual(validateGift({ ...good, photo: 'data:image/jpeg;base64,AAAA' }), []);
});

test('a house needs a name and a known theme', () => {
  assert.deepEqual(validateHouse({ ownerName: '小松果', theme: 'pine' }), []);
  assert.equal(validateHouse({ ownerName: ' ', theme: 'neon' }).length, 2);
});

test('anonymous gifts are signed as a mystery friend', () => {
  assert.equal(signature({ anonymous: true, fromName: '' }), '一位神秘的朋友');
  assert.equal(signature({ anonymous: false, fromName: ' 阿柚 ' }), '阿柚');
});

test('summarize counts each named friend once', () => {
  const s = summarize([
    { fromName: '阿柚', anonymous: false }, { fromName: '阿柚', anonymous: false },
    { fromName: 'Leo', anonymous: false }, { fromName: '', anonymous: true },
  ]);
  assert.deepEqual(s, { total: 4, friends: 2, secret: 1, names: ['阿柚', 'Leo'] });
});
