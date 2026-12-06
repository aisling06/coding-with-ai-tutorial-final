// A tiny stand-in for `node:assert/strict` with only the checks our tests use.
function fail(message) {
  throw new Error(message);
}

const assert = {
  ok(value, message) {
    if (!value) fail(message ?? `expected a truthy value, got ${value}`);
  },
  equal(actual, expected, message) {
    if (!Object.is(actual, expected)) fail(message ?? `expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  },
  deepEqual(actual, expected, message) {
    const a = JSON.stringify(actual);
    const b = JSON.stringify(expected);
    if (a !== b) fail(message ?? `expected ${b}, got ${a}`);
  },
  match(actual, pattern, message) {
    if (!pattern.test(String(actual))) fail(message ?? `"${actual}" does not match ${pattern}`);
  },
  async rejects(promise, pattern) {
    try {
      await promise;
    } catch (err) {
      if (pattern && !pattern.test(err.message)) fail(`rejected with "${err.message}", expected ${pattern}`);
      return;
    }
    fail('expected the promise to reject');
  },
};

export default assert;
