import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GIFTS, MOTIFS, THEMES, COVER_COLORS, DEFAULT_THEME, findById } from '../src/catalog.js';
import { GIFT_IDS, MOTIF_IDS } from '../src/art.js';

const unique = (list) => new Set(list.map((x) => x.id)).size === list.length;

test('ids are unique in every list', () => {
  for (const list of [GIFTS, MOTIFS, THEMES, COVER_COLORS]) assert.ok(unique(list));
});

test('every gift and cover pattern has a picture', () => {
  for (const g of GIFTS) assert.ok(GIFT_IDS.includes(g.id), `no picture for gift ${g.id}`);
  for (const m of MOTIFS) assert.ok(MOTIF_IDS.includes(m.id), `no picture for pattern ${m.id}`);
});

test('the gift shelf fills whole rows of 4', () => {
  assert.equal(GIFTS.length % 4, 0);
});

test('the default theme exists', () => {
  assert.ok(findById(THEMES, DEFAULT_THEME));
});
