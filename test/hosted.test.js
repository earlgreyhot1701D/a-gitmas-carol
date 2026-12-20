const test = require('node:test');
const assert = require('node:assert/strict');
const entry = require('../api/carol');
function response(data, status = 200, headers = {}) {
  return { ok: status === 200, status, headers: new Headers(headers), json: async () => data };
}
function repo(login, id = 1) {
  const name = login + '/lamp' + id;
  return {
    id,
    full_name: name,
    private: false,
    fork: false,
    archived: false,
    owner: { login },
    html_url: 'https://github.com/' + name,
    pushed_at: '2026-01-02T00:00:00Z'
  };
}
function codeSearchItem(fullName, path, fragment, options = {}) {
  const [owner] = fullName.split('/');
  const marker = fragment.match(/TODO|STUB/i)?.[0] ?? 'TODO';
  const item = {
    name: path.split('/').at(-1),
    path,
    sha: 'abc123',
    url: `https://api.github.com/repos/${fullName}/contents/${path}`,
    git_url: `https://api.github.com/repos/${fullName}/git/blobs/abc123`,
    html_url: `https://github.com/${fullName}/blob/abc123/${path}`,
    repository: {
      id: options.id ?? 1,
      full_name: fullName,
      private: options.private ?? false,
      fork: options.fork ?? false,
      owner: { login: options.ownerLogin ?? owner }
    },
    text_matches: [
      {
        object_url: `https://api.github.com/repos/${fullName}/contents/${path}?ref=main`,
        object_type: 'FileContent',
        property: 'content',
        fragment,
        matches: [{ text: marker, indices: [3, 3 + marker.length] }]
      }
    ]
  };
  if (!options.omitArchived) item.repository.archived = options.archived ?? false;
  return item;
}
async function post(handler, username = 'alice') {
  const res = {
    headers: {},
    setHeader(k, v) {
      this.headers[k] = v;
    },
    end(body) {
      this.data = JSON.parse(body);
    }
  };
  await handler(
    { method: 'POST', headers: { 'content-type': 'application/json' }, body: { username } },
    res
  );
  assert.equal(res.headers['Cache-Control'], 'no-store');
  assert.equal(res.headers['X-Robots-Tag'], 'noindex');
  assert.ok(!JSON.stringify(res).includes('mock-secret'));
  return res;
}
function simulate(action) {
  const calls = [];
  const handler = entry.createCarolHandler({
    allowLive: true,
    token: 'mock-secret',
    fetchImpl: async (u, o) => {
      calls.push({ u, o });
      const [, kind, name, sub] = u.pathname.split('/');
      const login =
        kind === 'users' ? name.toLowerCase() : u.searchParams.get('q').match(/user:(\S+)/)[1];
      const step = kind === 'search' ? 'search' : sub ? 'repos' : 'user';
      return (
        (await action?.(step, login, u, o)) ??
        response(
          step === 'user'
            ? { login, type: 'User' }
            : step === 'repos'
              ? [repo(login)]
              : { total_count: 0, items: [], incomplete_results: false }
        )
      );
    }
  });
  return { handler, calls };
}
test('individual lookup handles unknown, throttled, service and unsupported accounts', async () => {
  for (const [status, result] of [
    [404, 404],
    [429, 429],
    [503, 502],
    [200, 422]
  ]) {
    const { handler, calls } = simulate(() =>
      response({ type: 'Organization' }, status, status === 429 ? { 'retry-after': '11' } : {})
    );
    const r = await post(handler);
    assert.equal(r.statusCode, result);
    assert.equal(calls.length, 1);
    if (status === 429) assert.equal(r.headers['Retry-After'], '11');
  }
});
test('concurrent burst across independent instances isolates owners and canonical casing', async () => {
  const workers = [simulate(), simulate()];
  await Promise.all(
    Array.from({ length: 12 }, async (_, i) => {
      const r = await post(workers[i % 2].handler, 'User' + i);
      assert.equal(r.statusCode, 200);
      assert.equal(r.data.login, 'user' + i);
      const rows = [...r.data.ghosts.present.rows, ...r.data.ghosts.past.rows];
      assert.equal(rows[0].fullName, 'user' + i + '/lamp1');
    })
  );
  for (const w of workers) assert.equal(w.calls.length, 24);
});
test('five full pages and two searches capped at eight authenticated calls', async () => {
  const { handler, calls } = simulate((step, name, u) =>
    step === 'repos'
      ? response(
          Array.from({ length: 100 }, (_, i) =>
            repo(name, 100 * Number(u.searchParams.get('page')) + i)
          )
        )
      : undefined
  );
  const r = await post(handler);
  assert.equal(r.data.examined, 500);
  assert.equal(r.data.repoStatus, 'partial');
  assert.equal(r.data.searchStatus, 'partial');
  assert.equal(calls.length, 8);
  for (const { u, o } of calls.slice(1)) {
    assert.equal(u.searchParams.get('per_page'), '100');
    assert.equal(o.headers.Authorization, 'Bearer mock-secret');
    if (u.pathname === '/search/code') {
      assert.equal(o.headers.Accept, 'application/vnd.github.text-match+json');
    }
  }
});
test('partial page failure retains known rows', async () => {
  const { handler } = simulate((step, name, u) =>
    step === 'repos'
      ? u.searchParams.get('page') === '1'
        ? response(Array.from({ length: 100 }, (_, i) => repo(name, i)))
        : response({}, 503)
      : undefined
  );
  const r = await post(handler);
  assert.equal(r.data.repoStatus, 'partial');
  assert.equal(r.data.examined, 100);
});
test('search outcomes and quota preserve repository data', async () => {
  for (const [codes, status, n] of [
    [[200, 200], 'complete', 4],
    [[500, 200], 'partial', 4],
    [[500, 500], 'unavailable', 4],
    [[429], 'unavailable', 3]
  ]) {
    const { handler, calls } = simulate((step) =>
      step === 'search'
        ? response({ total_count: 0, items: [], incomplete_results: false }, codes.shift())
        : undefined
    );
    const r = await post(handler);
    assert.equal(r.data.searchStatus, status);
    assert.equal(r.data.examined, 1);
    assert.equal(calls.length, n);
  }
});
test('12 second deadline aborts work, manual retry gets a fresh budget', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  for (const phase of ['user', 'search']) {
    let ready;
    const started = new Promise((r) => (ready = r));
    let once = true;
    const { handler, calls } = simulate((step, name, u, o) => {
      if (step === phase && once) {
        once = false;
        return new Promise((resolve, reject) => {
          o.signal.addEventListener('abort', () => reject(o.signal.reason));
          ready();
        });
      }
    });
    const work = post(handler);
    await started;
    t.mock.timers.tick(11999);
    assert.equal(calls.at(-1).o.signal.aborted, false);
    t.mock.timers.tick(1);
    const r = await work;
    assert.equal(calls.length, phase === 'user' ? 1 : 3);
    assert.equal(r.statusCode, phase === 'user' ? 504 : 200);
    if (phase === 'search') assert.equal(r.data.searchStatus, 'unavailable');
    assert.equal((await post(handler)).data.searchStatus, 'complete');
  }
});
test('verified marker reaches the report without snippets or unrelated repositories', async () => {
  const item = (login) =>
    codeSearchItem(login + '/lamp1', 'src/main.js', '// TODO: confidential fixture words');
  const { handler } = simulate((step, name, u) =>
    step === 'search'
      ? response({
          items: u.searchParams.get('q').startsWith('TODO') ? [item(name), item('other')] : [],
          total_count: 2,
          incomplete_results: false
        })
      : undefined
  );
  const r = await post(handler);
  assert.equal(r.data.ghosts.future.total, 1);
  assert.equal(r.data.ghosts.future.rows[0].fullName, 'alice/lamp1');
  assert.doesNotMatch(JSON.stringify(r.data), /confidential fixture words|other\/lamp1/);
});
test('uses supported authenticated code-search queries and accepts only verified public allowlist hits', async () => {
  const items = [
    codeSearchItem('alice/lamp1', 'src/main.js', '// TODO: approved public example'),
    codeSearchItem('alice/private-repo', 'src/secret.js', '// TODO: private fixture', {
      private: true
    }),
    codeSearchItem('alice/forked', 'src/fork.js', '// TODO: fork fixture', { fork: true }),
    codeSearchItem('alice/archived', 'src/archive.js', '// STUB: archived fixture', {
      archived: true
    }),
    codeSearchItem('alice/lamp1', 'src/owner-mismatch.js', '// TODO: mismatched owner', {
      ownerLogin: 'another-user'
    }),
    codeSearchItem('alice/unlisted', 'src/unlisted.js', '// TODO: unlisted fixture')
  ];
  const { handler, calls } = simulate((step, name, u) =>
    step === 'search'
      ? response({
          total_count: items.length,
          incomplete_results: false,
          items: u.searchParams.get('q').startsWith('TODO') ? items : []
        })
      : undefined
  );
  const r = await post(handler, 'Alice');
  const searches = calls.filter(({ u }) => u.pathname === '/search/code');

  assert.equal(r.statusCode, 200);
  assert.equal(searches.length, 2);
  assert.deepEqual(
    searches.map(({ u }) => u.searchParams.get('q')),
    ['TODO user:alice in:file', 'STUB user:alice in:file']
  );
  for (const { u, o } of searches) {
    assert.equal(u.searchParams.get('q').includes('is:public'), false);
    assert.equal(u.searchParams.get('per_page'), '100');
    assert.equal(u.searchParams.get('page'), '1');
    assert.equal(o.headers.Authorization, 'Bearer mock-secret');
    assert.equal(o.headers.Accept, 'application/vnd.github.text-match+json');
  }
  assert.deepEqual(
    r.data.ghosts.future.rows.map((item) => item.path),
    ['src/main.js']
  );
  assert.doesNotMatch(
    JSON.stringify(r.data),
    /private fixture|fork fixture|archived fixture|mismatched owner|unlisted fixture/
  );
});
test('joins omitted archive metadata for 47 hits to five verified files without extra requests', async () => {
  const paths = ['src/a.ts', 'src/b.ts', 'src/c.ts', 'src/d.ts', 'src/e.ts'];
  const todoHits = Array.from({ length: 7 }, (_, i) =>
    codeSearchItem('alice/lamp1', paths[i % paths.length], `// TODO: verified ${i}`, {
      omitArchived: true
    })
  );
  const stubHits = Array.from({ length: 40 }, (_, i) =>
    codeSearchItem('alice/lamp1', paths[i % paths.length], `// STUB: verified ${i}`, {
      omitArchived: true
    })
  );
  assert.ok(todoHits.concat(stubHits).every((item) => !Object.hasOwn(item.repository, 'archived')));
  const { handler, calls } = simulate((step, name, u) =>
    step === 'search'
      ? response({
          total_count: u.searchParams.get('q').startsWith('TODO')
            ? todoHits.length
            : stubHits.length,
          incomplete_results: false,
          items: u.searchParams.get('q').startsWith('TODO') ? todoHits : stubHits
        })
      : undefined
  );
  const r = await post(handler, 'Alice');

  assert.equal(r.statusCode, 200);
  assert.equal(calls.length, 4);
  assert.equal(r.data.ghosts.future.total, 5);
  assert.equal(r.data.ghosts.future.rows.length, 5);
  assert.equal(r.data.searchStatus, 'complete', JSON.stringify(r.data.warnings));
  assert.equal(Object.hasOwn(r.data, 'repositories'), false);
  assert.equal(Object.hasOwn(r.data, 'searchAllowlist'), false);
  assert.ok(
    r.data.ghosts.future.rows.every(
      (row) => !Object.hasOwn(row, 'id') && !Object.hasOwn(row, 'archived')
    )
  );
});
test('exhausted search quota stops the next marker request', async () => {
  const { handler, calls } = simulate((step) =>
    step === 'search' ? response({}, 403, { 'x-ratelimit-remaining': '0' }) : undefined
  );
  const r = await post(handler);
  assert.equal(calls.length, 3);
  assert.equal(r.data.searchStatus, 'unavailable');
});
test('offline production entry rejects malformed and oversized bodies before retrieval', async () => {
  for (const [body, code] of [
    ['{', 400],
    [' '.repeat(17000), 413]
  ]) {
    const res = { setHeader() {}, end() {} };
    await entry({ body, method: 'POST', headers: { 'content-type': 'application/json' } }, res);
    assert.equal(res.statusCode, code);
  }
});
