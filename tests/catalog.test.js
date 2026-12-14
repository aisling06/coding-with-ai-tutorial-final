import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GIFTS, GIFT_VIBES, giftsForVibe, MOTIFS, THEMES, SHAPES, COVER_COLORS, DEFAULT_THEME, DEFAULT_SHAPE, findById } from '../src/catalog.js';
import { GIFT_IDS, SHAPE_IDS } from '../src/art.js';
import { CARD_IDS } from '../src/cards.js';

const unique = (list) => new Set(list.map((x) => x.id)).size === list.length;

test('ids are unique in every list', () => {
  for (const list of [GIFTS, GIFT_VIBES, MOTIFS, THEMES, SHAPES, COVER_COLORS]) assert.ok(unique(list));
});

test('every gift, cover pattern and house style has a picture', () => {
  for (const s of SHAPES) assert.ok(SHAPE_IDS.includes(s.id), `no roof for style ${s.id}`);
  for (const g of GIFTS) assert.ok(GIFT_IDS.includes(g.id), `no picture for gift ${g.id}`);
  for (const m of MOTIFS) assert.ok(CARD_IDS.includes(m.id), `no card scene for ${m.id}`);
});

test('the gift shelf fills whole rows of 4', () => {
  assert.equal(GIFTS.length % 4, 0);
});

test('the default color and style exist', () => {
  assert.ok(findById(THEMES, DEFAULT_THEME));
  assert.ok(findById(SHAPES, DEFAULT_SHAPE));
});

test('every gift belongs to a vibe that exists', () => {
  for (const g of GIFTS) assert.ok(findById(GIFT_VIBES, g.vibe), `gift ${g.id} has unknown vibe ${g.vibe}`);
});

test('each vibe shelf fills whole rows of 4', () => {
  for (const v of GIFT_VIBES) {
    const shelf = giftsForVibe(v.id);
    assert.ok(shelf.length > 0, `vibe ${v.id} is empty`);
    assert.equal(shelf.length % 4, 0, `vibe ${v.id} has ${shelf.length} gifts`);
  }
});

test('giftsForVibe returns only that vibe, and every gift is on some shelf', () => {
  assert.ok(giftsForVibe('cozy').every((g) => g.vibe === 'cozy'));
  assert.deepEqual(giftsForVibe('nope'), []);
  const total = GIFT_VIBES.reduce((n, v) => n + giftsForVibe(v.id).length, 0);
  assert.equal(total, GIFTS.length);
});

test('gift ids from older houses still exist', () => {
  const old = ['candle', 'socks', 'record', 'snowglobe', 'blanket', 'cocoa', 'camera', 'sweater', 'beanie', 'wallet',
    'radio', 'perfume', 'bear', 'champagne', 'boots', 'scarf', 'headphones', 'chocolate', 'book', 'flowers'];
  for (const id of old) assert.ok(findById(GIFTS, id), `old gift ${id} is missing`);
});
