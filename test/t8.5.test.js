'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { compose } = require('../src/morning');
const { familyFor } = require('../src/reading');
const library = require('../src/readings.json');

test('all 24 distinct local readings are reachable and preserve the share quote', () => {
  const seen = new Set();
  for (const [family, p, n, f, b, repo = 'complete', search = 'complete'] of [
    ['empty', 0, 0, 0, 0],
    ['quiet', 0, 0, 0, 3],
    ['workshop', 22, 0, 0, 0],
    ['busy', 0, 21, 0, 0],
    ['list', 0, 1, 16, 0],
    ['returning', 3, 5, 4, 4],
    ['partial', 1, 0, 1, 3, 'partial'],
    ['unavailable', null, null, null, null, 'unavailable', 'unavailable']
  ]) {
    assert.equal(familyFor(repo, search, p, n, f, b), family);
    for (let year = 2000; year <= 2026; year++) {
      const r = {
        year,
        repoStatus: repo,
        searchStatus: search,
        betweenCount: b,
        ghosts: { past: { total: p }, present: { total: n }, future: { total: f } }
      };
      const story = compose(r);
      assert.deepEqual(story, compose({ ...r, login: 'PRIVATE' }));
      assert.equal(story.assisted, false);
      assert.ok(library[family].some((row) => row.join(' ') === story.paragraphs.join(' ')));
      assert.equal(story.excerpt, story.paragraphs[1]);
      assert.ok(story.excerpt.length <= 80);
      const prose = story.paragraphs.join(' ');
      assert.ok(prose.split(/\s+/).length >= 75 && prose.split(/\s+/).length <= 110);
      assert.doesNotMatch(
        prose,
        /God bless|PRIVATE|undefined|null|\d|you (failed|promised|abandoned)/i
      );
      seen.add(prose);
    }
  }
  assert.equal(seen.size, 24);
});
test('coverage takes precedence and boundary counts route consistently', () => {
  const pick = (...args) => familyFor('complete', 'complete', ...args);
  assert.equal(pick(5, 2, 7, 0), 'workshop');
  assert.equal(pick(2, 5, 7, 0), 'busy');
  assert.equal(pick(2, 5, 8, 0), 'list');
  assert.equal(pick(5, 2, 0, 1), 'returning');
  assert.equal(pick(0, 0, 0, null), 'partial');
  assert.equal(familyFor('complete', 'unavailable', 22, 0, null, 0), 'unavailable');
  assert.equal(familyFor('complete', 'partial', 0, 0, 99, 0), 'partial');
});
test('published sample and fixtures use the same local reading', () => {
  for (const name of [
    'sample',
    'fixtures/complete',
    'fixtures/empty',
    'fixtures/partial',
    'fixtures/unavailable'
  ]) {
    const r = require('../public/' + name + '.json');
    const m = r.story.christmasMorning;
    assert.deepEqual(m.paragraphs, compose(r).paragraphs);
    assert.equal(m.excerpt, compose(r).excerpt);
    assert.equal(m.assisted, false);
  }
});
