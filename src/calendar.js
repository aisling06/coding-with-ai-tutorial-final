// Date logic for the advent house. No DOM code here, so it can be tested with `node --test`.
// All dates use the device's local time zone: "Christmas" is Dec 25 00:00 where the owner is.

export const SLOT_COUNT = 25;

// Which Christmas a house belongs to. A house made on Dec 26 or later counts down to next year.
export function houseYear(created) {
  const d = new Date(created);
  const afterChristmas = d.getMonth() === 11 && d.getDate() >= 26;
  return afterChristmas ? d.getFullYear() + 1 : d.getFullYear();
}

export function unlockDate(year) {
  return new Date(year, 11, 25, 0, 0, 0, 0);
}

// True from Dec 25 00:00 on: the box opens and friends can no longer add gifts.
export function isUnlocked(year, now) {
  return new Date(now).getTime() >= unlockDate(year).getTime();
}

// Time left until the box opens, split into parts for the countdown. All zero once unlocked.
export function countdown(year, now) {
  let ms = Math.max(0, unlockDate(year).getTime() - new Date(now).getTime());
  const days = Math.floor(ms / 86400000); ms -= days * 86400000;
  const hours = Math.floor(ms / 3600000); ms -= hours * 3600000;
  const minutes = Math.floor(ms / 60000); ms -= minutes * 60000;
  const seconds = Math.floor(ms / 1000);
  return { days, hours, minutes, seconds };
}

// Whole days left, matching the countdown's day number (0 on Christmas Eve).
export function daysLeft(year, now) {
  return countdown(year, now).days;
}

// "3 days to go" for the toasts, or a special line on the last day.
export function waitText(year, now) {
  if (isUnlocked(year, now)) return "It's Christmas!";
  const d = daysLeft(year, now);
  if (d === 0) return 'Opens at midnight tonight';
  return d === 1 ? '1 day to go' : `${d} days to go`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "Dec 6"
export function formatShortDate(when) {
  const d = new Date(when);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

// "Dec 6, 2026"
export function formatLongDate(when) {
  return `${formatShortDate(when)}, ${new Date(when).getFullYear()}`;
}
