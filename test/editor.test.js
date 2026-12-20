'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { compose, choices } = require('../src/morning');
const { selectMorning } = require('../src/selectMorning');
const report = (p, n, f, b = 0) => ({
  year: 2026,
  repoStatus: 'complete',
  searchStatus: 'complete',
  betweenCount: b,
  ghosts: { past: { total: p }, present: { total: n }, future: { total: f } }
});
test('equal totals with different patterns receive different scenes', () => {
  assert.notDeepEqual(choices(report(41, 7, 5))[2], choices(report(7, 41, 5))[2]);
});
const { cloudflareEditor } = require('../src/cloudflareEditor');
test('all scenes, including Between only, remain factual and within bounds', () => {
  const keys = new Set();
  for (const totals of [
    [0, 0, 0, 4],
    [41, 7, 5, 8],
    [7, 41, 5],
    [0, 1, 0],
    [1, 1, 0],
    [1, 1, 1],
    [1, 1, 4],
    [0, 0, 0],
    [0, 0, 1],
    [500, 500, 500, 500]
  ]) {
    const r = report(...totals),
      slots = choices(r);
    keys.add(Object.keys(slots[2])[0]);
    for (const ids of slots.reduce(
      (a, s) => a.flatMap((xs) => Object.keys(s).map((k) => xs.concat(k))),
      [[]]
    )) {
      const story = compose(r, ids),
        text = story.paragraphs.join(' '),
        n = text.split(/\s+/).length;
      assert.ok(n >= 75 && n <= 110 && story.assisted, n + ' ' + text);
      assert.doesNotMatch(
        text,
        /you (?:forgot|promised|failed|abandoned|wrote|built)|\b1 repositories\b|undefined|null/i
      );
      if (totals[3]) assert.match(text, /Between them sat/);
    }
  }
  assert.equal(keys.size, 8);
});
test('stable varied readings', () => {
  const seen = new Set();
  for (let i = 2; i < 102; i++) {
    const r = report(i, 7, 5);
    assert.deepEqual(compose(r), compose(r));
    seen.add(compose(r).paragraphs.join(' ').replace(/\d+/g, 'N'));
  }
  const library = require('../src/readings.json');
  for (const family of ['busy', 'returning', 'workshop']) {
    const reached = library[family].filter((row) => seen.has(row.join(' ')));
    assert.ok(reached.length >= 2, family);
  }
});
test('mock Cloudflare wire, safe success, invalid output and quota fallback', async () => {
  const r = report(41, 7, 5, 8);
  r.login = 'PRIVATE';
  const ids = choices(r).map((s) => Object.keys(s)[0]);
  let calls = 0;
  const config = {
    accountId: 'a'.repeat(32),
    token: 'dummy',
    request: async (url, opt) => {
      calls++;
      assert.ok(!opt.body.includes('PRIVATE') && !opt.body.includes('dummy'));
      assert.equal(opt.redirect, 'error');
      assert.match(url, /^https:\/\/api\.cloudflare\.com\//);
      return Response.json({ success: true, result: { response: JSON.stringify(ids) } });
    }
  };
  for (const gates of [{}, { enabled: true }, { zeroCostVerified: true }]) {
    assert.deepEqual(await selectMorning(r, cloudflareEditor({ ...config, ...gates })), compose(r));
  }
  assert.equal(calls, 0);
  const on = { ...config, enabled: true, zeroCostVerified: true };
  await selectMorning({ ...r, repoStatus: 'partial' }, cloudflareEditor(on));
  assert.equal(calls, 0);
  assert.deepEqual(await selectMorning(r, cloudflareEditor(on)), compose(r, ids));
  assert.equal(calls, 1);
  for (const response of [
    new Response('', { status: 429 }),
    new Response('invalid'),
    Response.json({ success: true, result: { response: 'You failed' } })
  ]) {
    assert.deepEqual(
      await selectMorning(r, cloudflareEditor({ ...on, request: async () => response })),
      compose(r)
    );
  }
});
test('Cloudflare native arrays and JSON strings follow identical slot rules', async () => {
  const r = report(41, 7, 5, 8);
  const ids = choices(r).map((s) => Object.keys(s)[0]);
  const [a, b, c, d] = ids;
  for (const value of [
    ids,
    [a, a, c, d],
    [b, a, c, d],
    [a, b, c],
    [a, b, c, d, d],
    [a, b, c, [d]],
    [a, b, c, 'constructor'],
    [a, b, c, 'x'.repeat(181)],
    { ids },
    null
  ]) {
    for (const response of [value, JSON.stringify(value)]) {
      const provider = cloudflareEditor({
        accountId: 'a'.repeat(32),
        token: 'dummy',
        enabled: true,
        zeroCostVerified: true,
        request: async () => Response.json({ success: true, result: { response } })
      });
      assert.deepEqual(
        await selectMorning(r, provider),
        compose(r, value === ids ? ids : undefined)
      );
    }
  }
});
test('single content envelope still requires exact slots and cannot override a primary answer', async () => {
  const r = report(3, 5, 4, 4);
  const ids = choices(r).map((s) => Object.keys(s)[0]);
  const message = { message: { content: JSON.stringify(ids) } };
  for (const result of [
    { choices: [message] },
    { choices: [message, message] },
    { response: ['carriage', 'room', 'hearing', 'toast'], choices: [message] }
  ]) {
    const a = cloudflareEditor({
      accountId: 'a'.repeat(32),
      token: 'dummy',
      enabled: true,
      zeroCostVerified: true,
      request: async () => Response.json({ success: true, result })
    });
    assert.equal(
      (await selectMorning(r, a)).assisted,
      result.choices.length === 1 && !result.response
    );
  }
});
