import { test } from 'node:test';
import assert from 'node:assert/strict';
import { houseYear, isUnlocked, countdown, daysLeft, waitText } from '../src/calendar.js';

test('a house made before Christmas counts down to this year', () => {
  assert.equal(houseYear(new Date(2026, 11, 6)), 2026);
  assert.equal(houseYear(new Date(2026, 11, 25, 10)), 2026);
});

test('a house made after Christmas counts down to next year', () => {
  assert.equal(houseYear(new Date(2026, 11, 26)), 2027);
});

test('the box opens exactly at Dec 25 00:00', () => {
  assert.equal(isUnlocked(2026, new Date(2026, 11, 24, 23, 59, 59)), false);
  assert.equal(isUnlocked(2026, new Date(2026, 11, 25, 0, 0, 0)), true);
});

test('countdown splits the time left into days, hours, minutes, seconds', () => {
  const t = countdown(2026, new Date(2026, 11, 23, 22, 30, 15));
  assert.deepEqual(t, { days: 1, hours: 1, minutes: 29, seconds: 45 });
});

test('countdown is all zero once unlocked', () => {
  assert.deepEqual(countdown(2026, new Date(2026, 11, 26)), { days: 0, hours: 0, minutes: 0, seconds: 0 });
});

test('the toast text matches the countdown', () => {
  assert.equal(daysLeft(2026, new Date(2026, 11, 6, 17)), 18);
  assert.equal(waitText(2026, new Date(2026, 11, 6, 17)), '还有 18 天');
  assert.equal(waitText(2026, new Date(2026, 11, 24, 12)), '今晚零点就能拆啦');
  assert.equal(waitText(2026, new Date(2026, 11, 25, 1)), '圣诞节到啦');
});
