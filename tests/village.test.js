import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spiralPoint, villageMessage } from '../src/village.js';

test('the tree spiral starts at a point and stays inside the cone', () => {
  const top = spiralPoint(0, 5, 1.2, 3);
  assert.ok(Math.abs(top.x) < 1e-9 && Math.abs(top.z) < 1e-9);
  for (let i = 0; i <= 50; i++) {
    const t = i / 50;
    const p = spiralPoint(t, 5, 0.7, 12.3);
    assert.ok(Math.hypot(p.x, p.z) <= t + 1e-9, `point at t=${t} is outside the cone`);
    assert.equal(p.y, t);
  }
});

test('the warm note greets the owner and counts the gifts', () => {
  const m = villageMessage('Mia', 24);
  assert.equal(m.title, 'Merry Christmas, Mia');
  assert.equal(m.lines.length, 3);
  assert.match(m.lines[1], /24 ornaments/);
  assert.match(villageMessage('Mia', 1).lines[1], /1 ornament is/);
  assert.ok(!/\b0\b/.test(villageMessage('Mia', 0).lines.join(' ')), 'no "0 ornaments" line');
});

test('the music box plays Silent Night in whole 6/8 bars, with one bass note per bar', async () => {
  const { SILENT_NIGHT, SILENT_NIGHT_BASS, noteFreq } = await import('../src/music.js');
  const eighths = SILENT_NIGHT.reduce((n, [, len]) => n + len, 0);
  assert.equal(eighths % 6, 0);
  assert.equal(SILENT_NIGHT_BASS.length, eighths / 6);
  assert.ok(Math.abs(noteFreq('A4') - 440) < 1e-9);
  assert.ok(Math.abs(noteFreq('C4') - 261.63) < 0.01);
  assert.ok(Math.abs(noteFreq('A3') - 220) < 1e-9);
});
