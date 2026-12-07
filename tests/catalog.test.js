import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GIFTS, MOTIFS, THEMES, SHAPES, COVER_COLORS, DEFAULT_THEME, DEFAULT_SHAPE, findById } from '../src/catalog.js';
import { GIFT_IDS, SHAPE_IDS } from '../src/art.js';
import { CARD_IDS } from '../src/cards.js';

const unique = (list) => new Set(list.map((x) => x.id)).size === list.length;

test('ids are unique in every list', () => {
  for (const list of [GIFTS, MOTIFS, THEMES, SHAPES, COVER_COLORS]) assert.ok(unique(list));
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
