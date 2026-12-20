const test = require('node:test');
const assert = require('node:assert/strict');
const { fetchRepos } = require('../src/fetchRepos');
const { classifyRepos } = require('../src/classify');
const { getRepositoryReport } = require('../src');

const AS_OF = '2026-12-15T00:00:00.000Z';

function repo(id, pushedAt, options = {}) {
  const fullName = options.fullName ?? `owner/repo-${id}`;
  return {
    id,
    full_name: fullName,
    html_url: `https://github.com/${fullName}`,
    owner: { login: options.owner ?? 'owner' },
    private: options.private ?? false,
    fork: options.fork ?? false,
    archived: options.archived ?? false,
    pushed_at: pushedAt
  };
}

function jsonResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    async json() {
      return body;
    }
  };
}

function makeFetch(pages) {
  const urls = [];
  const fetchImpl = async (url) => {
    urls.push(new URL(url));
    return jsonResponse(pages[urls.length - 1] ?? []);
  };
  fetchImpl.urls = urls;
  return fetchImpl;
}

test('supports a 2027 report-year fixture', () => {
  const result = classifyRepos(
    {
      repositories: [repo(1, '2027-01-14T00:00:00.000Z')],
      examined: 1,
      asOf: '2027-01-15T00:00:00.000Z'
    },
    { reportYear: 2027, login: 'owner' }
  );

  assert.equal(result.reportYear, 2027);
  assert.equal(result.asOf, '2027-01-15T00:00:00.000Z');
  assert.equal(result.present.length, 1);
});

test('clamps a 2026 snapshot after December to the final UTC instant', () => {
  const result = classifyRepos(
    {
      repositories: [repo(1, '2026-12-31T23:59:59.999Z')],
      examined: 1,
      asOf: '2027-01-01T00:00:00.000Z'
    },
    { reportYear: 2026, login: 'owner' }
  );

  assert.equal(result.asOf, '2026-12-31T23:59:59.999Z');
  assert.equal(result.present.length, 1);
});

test('rejects a future edition year relative to the UTC snapshot', () => {
  assert.throws(
    () =>
      classifyRepos(
        { repositories: [], examined: 0, asOf: '2026-12-15T00:00:00.000Z' },
        { reportYear: 2027, login: 'owner' }
      ),
    /reportYear cannot be later/
  );
});

test('excludes private, non-owned, forked and archived repos with fork precedence', async () => {
  const records = [
    repo(1, AS_OF),
    repo(2, AS_OF, { fork: true }),
    repo(3, AS_OF, { archived: true }),
    repo(4, AS_OF, { fork: true, archived: true }),
    repo(5, AS_OF, { private: true }),
    repo(6, AS_OF, { owner: 'other' }),
    repo(1, AS_OF)
  ];
  const fetched = await fetchRepos('owner', { fetchImpl: makeFetch([records]) });
  const result = classifyRepos(fetched, { login: 'owner' });
  const excluded = Object.values(result.excludedCounts).reduce((sum, count) => sum + count, 0);

  assert.deepEqual(
    fetched.repositories.map((item) => item.id),
    [1]
  );
  assert.equal(result.examined, 6);
  assert.equal(result.excludedCounts.fork, 2);
  assert.equal(result.excludedCounts.archived, 1);
  assert.equal(result.excludedCounts.private, 1);
  assert.equal(result.excludedCounts.notOwned, 1);
  assert.equal(excluded + result.past.length + result.present.length + result.betweenCount, 6);
});

test('fetches 101 repositories using two pages of at most 100', async () => {
  const pageOne = Array.from({ length: 100 }, (_, index) => repo(index + 1, AS_OF));
  const fetchImpl = makeFetch([pageOne, [repo(101, AS_OF)]]);
  const fetched = await fetchRepos('owner', { fetchImpl });

  assert.equal(fetched.examined, 101);
  assert.equal(fetched.repositories.length, 101);
  assert.equal(fetched.pagesFetched, 2);
  assert.equal(fetched.paginationStatus, 'complete');
  assert.deepEqual(
    fetchImpl.urls.map((url) => url.searchParams.get('page')),
    ['1', '2']
  );
  assert.ok(fetchImpl.urls.every((url) => url.searchParams.get('per_page') === '100'));
  assert.ok(fetchImpl.urls.every((url) => url.origin === 'https://api.github.com'));
});

test('stops at five pages and marks a full final page partial', async () => {
  const pages = Array.from({ length: 5 }, (_, page) =>
    Array.from({ length: 100 }, (_, index) => repo(page * 100 + index + 1, AS_OF))
  );
  const fetchImpl = makeFetch([...pages, [repo(501, AS_OF)]]);
  const fetched = await fetchRepos('owner', { fetchImpl });

  assert.equal(fetched.pagesFetched, 5);
  assert.equal(fetchImpl.urls.length, 5);
  assert.equal(fetched.paginationStatus, 'partial');
  assert.equal(fetched.examined, 500);
});

test('excludes missing, future and prior-year push dates with distinct reasons', () => {
  const result = classifyRepos(
    {
      repositories: [
        repo(1, null),
        repo(2, '2026-12-16T00:00:00.000Z'),
        repo(3, '2025-12-15T00:00:00.000Z')
      ],
      examined: 3,
      asOf: AS_OF
    },
    { reportYear: 2026, login: 'owner' }
  );

  assert.equal(result.excludedCounts.missingPushDate, 1);
  assert.equal(result.excludedCounts.futurePush, 1);
  assert.equal(result.excludedCounts.priorYear, 1);
  assert.equal(result.past.length + result.present.length + result.betweenCount, 0);
});

test('classifies exact complete UTC-day thresholds of 30, 31, 60 and 61 days', () => {
  const dates = [30, 31, 60, 61].map((days, index) =>
    repo(index + 1, new Date(Date.parse(AS_OF) - days * 24 * 60 * 60 * 1000).toISOString())
  );
  const result = classifyRepos(
    { repositories: dates, examined: dates.length, asOf: AS_OF },
    { reportYear: 2026, login: 'owner' }
  );

  assert.deepEqual(
    result.present.map((item) => item.fullName),
    ['owner/repo-1']
  );
  assert.equal(result.betweenCount, 2);
  assert.deepEqual(
    result.past.map((item) => item.fullName),
    ['owner/repo-4']
  );
});

test('sorts Past and Present newest first and breaks timestamp ties by fullName', () => {
  const result = classifyRepos(
    {
      repositories: [
        repo(1, '2026-12-14T00:00:00.000Z', { fullName: 'owner/zulu' }),
        repo(2, '2026-12-14T00:00:00.000Z', { fullName: 'owner/alpha' }),
        repo(3, '2026-10-01T00:00:00.000Z', { fullName: 'owner/past-old' }),
        repo(4, '2026-10-15T00:00:00.000Z', { fullName: 'owner/past-new' })
      ],
      examined: 4,
      asOf: AS_OF
    },
    { login: 'owner' }
  );

  assert.deepEqual(
    result.present.map((item) => item.fullName),
    ['owner/alpha', 'owner/zulu']
  );
  assert.deepEqual(
    result.past.map((item) => item.fullName),
    ['owner/past-new', 'owner/past-old']
  );
});

test('does not expose upstream error text or send credentials', async () => {
  const errorFetch = async () => ({
    ok: false,
    status: 403,
    async json() {
      return { message: 'secret response text' };
    }
  });

  await assert.rejects(fetchRepos('owner', { fetchImpl: errorFetch }), {
    message: 'GitHub repository request failed (HTTP 403).'
  });
  let requestOptions;
  await fetchRepos('owner', {
    fetchImpl: async (url, options) => {
      requestOptions = options;
      return jsonResponse([repo(1, AS_OF)]);
    }
  });
  assert.equal(requestOptions.method, undefined);
  assert.equal(requestOptions.headers.Authorization, undefined);
  await assert.rejects(fetchRepos('../private'), /valid individual GitHub login/);
});

test('preserves retrieval error causes without exposing them in public messages', async () => {
  const cause = new Error('upstream diagnostic');
  await assert.rejects(
    fetchRepos('owner', {
      fetchImpl: async () => {
        throw cause;
      }
    }),
    (error) => {
      assert.equal(error.message, 'Unable to retrieve public repositories from GitHub.');
      assert.equal(error.cause, cause);
      assert.doesNotMatch(error.message, /upstream diagnostic/);
      return true;
    }
  );
});

test('provides a single retrieval-and-classification entry point', async () => {
  const result = await getRepositoryReport('owner', {
    reportYear: 2026,
    fetchImpl: makeFetch([[repo(1, AS_OF)]])
  });
  const excluded = Object.values(result.excludedCounts).reduce((sum, count) => sum + count, 0);

  assert.equal(result.examined, 1);
  assert.equal(result.past.length + result.present.length + result.betweenCount + excluded, 1);
});
