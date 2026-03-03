const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { capitalise, clamp, unique } = require('../src/utils');

describe('capitalise', () => {
  it('capitalises the first letter', () => {
    assert.equal(capitalise('hello'), 'Hello');
  });

  it('returns empty string for empty input', () => {
    assert.equal(capitalise(''), '');
  });

  it('handles single character', () => {
    assert.equal(capitalise('a'), 'A');
  });
});

describe('clamp', () => {
  it('clamps above max', () => {
    assert.equal(clamp(15, 0, 10), 10);
  });

  it('clamps below min', () => {
    assert.equal(clamp(-5, 0, 10), 0);
  });

  it('returns value when within range', () => {
    assert.equal(clamp(5, 0, 10), 5);
  });
});

describe('unique', () => {
  it('removes duplicates', () => {
    assert.deepEqual(unique([1, 2, 2, 3]), [1, 2, 3]);
  });

  it('returns empty array for empty input', () => {
    assert.deepEqual(unique([]), []);
  });

  it('works with strings', () => {
    assert.deepEqual(unique(['a', 'b', 'a']), ['a', 'b']);
  });
});
