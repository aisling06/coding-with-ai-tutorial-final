// "What time is it?" for the app. The demo panel can pretend it's Christmas so you can try
// opening gifts in December; this only works in local mode (the online server checks real time).
const KEY = 'pinecone:demoDate';

export function demoDate() {
  return localStorage.getItem(KEY);
}

export function setDemoDate(iso) {
  if (iso) localStorage.setItem(KEY, iso);
  else localStorage.removeItem(KEY);
}

export function now() {
  const fake = demoDate();
  if (!fake) return new Date();
  // Keep the clock ticking from the fake moment so the countdown still moves.
  const [at, setAt] = fake.split('|');
  return new Date(new Date(at).getTime() + (Date.now() - Number(setAt)));
}

export function pretendItIs(date) {
  setDemoDate(`${new Date(date).toISOString()}|${Date.now()}`);
}
