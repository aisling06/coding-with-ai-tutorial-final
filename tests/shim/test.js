// A tiny stand-in for `node:test` so tests/browser.html can run the tests in a browser.
const tests = [];

export function test(name, fn) {
  tests.push({ name, fn });
}

export async function run() {
  const results = [];
  for (const t of tests) {
    try {
      await t.fn();
      results.push({ name: t.name, ok: true });
    } catch (err) {
      results.push({ name: t.name, ok: false, error: err.message });
    }
  }
  return results;
}
