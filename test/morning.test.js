const test = require('node:test');
const assert = require('node:assert/strict');
const { compose, choices } = require('../src/morning');
const { selectMorning } = require('../src/selectMorning');
const fixture = require('../public/fixtures/complete.json');
test('Christmas Morning tells the audited story', () => {
  const input = structuredClone(fixture);
  input.ghosts.past.total = 41;
  input.ghosts.present.total = 7;
  input.ghosts.future.total = 5;
  const result = compose(input);
  assert.equal(result.assisted, false);
  assert.doesNotMatch(result.paragraphs.join(' '), /41|7|5/);
  assert.ok(require('../src/readings.json').workshop.some((row) => row[1] === result.excerpt));
});
function combinations([slot, ...rest]) {
  return slot ? Object.keys(slot).flatMap((x) => combinations(rest).map((xs) => [x, ...xs])) : [[]];
}
test('all passage sets are grounded, hopeful and between 75 and 110 words', () => {
  for (const type of ['complete', 'partial', 'unavailable', 'empty']) {
    const report = structuredClone(require('../public/fixtures/' + type + '.json'));
    for (const count of [0, 1, 5, 500]) {
      if (type === 'complete') report.ghosts.future.total = count;
      for (const ids of combinations(choices(report))) {
        const { paragraphs, excerpt, assisted } = compose(report, ids);
        const text = paragraphs.join(' ');
        const n = text.split(/\s+/).length;
        assert.ok(assisted && text.includes(excerpt));
        assert.ok(n >= 75 && n <= 110, n + ' ' + text);
        assert.doesNotMatch(
          text,
          /God bless|forgotten|you promised|you said|abandoned|finished|undefined|null/i
        );
        if (['partial', 'unavailable'].includes(type)) assert.doesNotMatch(text, /\d/);
      }
    }
  }
});
const adapter = (choose) => ({ choose, enabled: true, zeroCostVerified: true });
test('no calls without both gates, never accept model prose or incompatible IDs', async () => {
  let calls = 0;
  const a = adapter(() => {
    calls++;
    return 'anything';
  });
  for (const setup of [null, { ...a, enabled: false }, { ...a, zeroCostVerified: false }]) {
    assert.deepEqual(await selectMorning(fixture, setup), compose(fixture));
  }
  assert.equal(calls, 0);
  for (const raw of [
    'invented text',
    '["page","page","page","page"]',
    '["hearing","reading","agenda","constructor"]',
    '["hearing","reading","agenda","rest","extra"]',
    'a'.repeat(181)
  ]) {
    assert.deepEqual(
      await selectMorning(
        fixture,
        adapter(() => raw)
      ),
      compose(fixture)
    );
  }
  assert.deepEqual(
    await selectMorning(
      fixture,
      adapter(() => {
        throw Error();
      })
    ),
    compose(fixture)
  );
});
test('one call with only approved labels and numbers, no visitor text', async () => {
  const r = structuredClone(fixture);
  r.login = 'FORBIDDEN';
  r.ghosts.past.rows = [{ fullName: 'FORBIDDEN', path: 'FORBIDDEN' }];
  let calls = 0,
    payload;
  const result = await selectMorning(
    r,
    adapter((input) => {
      calls++;
      payload = input;
      return JSON.stringify(input.slots.map((s) => s[0]));
    })
  );
  assert.equal(calls, 1);
  assert.equal(result.assisted, true);
  assert.doesNotMatch(JSON.stringify([payload, result]), /FORBIDDEN/);
  assert.deepEqual(Object.keys(payload).sort(), [
    'counts',
    'coverage',
    'instruction',
    'slots',
    'year'
  ]);
});
test('slow selector is aborted once and returns local text', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let calls = 0,
    signal;
  const result = selectMorning(
    fixture,
    adapter((_, s) => {
      calls++;
      signal = s;
      return new Promise(() => {});
    })
  );
  t.mock.timers.tick(1500);
  assert.deepEqual(await result, compose(fixture));
  assert.equal(signal.aborted, true);
  assert.equal(calls, 1);
});
test('synthetic sample includes the same extract and one blessing without inference', () => {
  const m = require('../public/sample.json').story.christmasMorning;
  assert.equal(m.assisted, false);
  assert.ok(m.paragraphs.join(' ').includes(m.excerpt));
  assert.equal(m.closing, 'God bless us, every commit.');
});
