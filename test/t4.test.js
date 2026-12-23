const test = require('node:test');
const assert = require('node:assert/strict');
const { assembleReport } = require('../src/report');
const { getRepositoryReport } = require('../src');

const AS_OF = '2026-12-15T12:34:56.000Z';

function repository(fullName, pushedAt, options = {}) {
  return {
    id: options.id ?? fullName,
    full_name: fullName,
    html_url: `https://github.com/${fullName}`,
    owner: { login: fullName.split('/')[0] },
    private: false,
    fork: options.fork ?? false,
    archived: options.archived ?? false,
    pushed_at: pushedAt
  };
}

function row(fullName, pushedAt) {
  return {
    fullName,
    pushedAt,
    url: `https://github.com/${fullName}`,
    fork: false,
    archived: false
  };
}

function file(fullName, path, marker = 'TODO', options = {}) {
  const [owner, repo] = fullName.split('/');
  return {
    fullName,
    path,
    marker,
    url: options.url ?? `https://github.com/${owner}/${repo}/blob/abc123/${path}`
  };
}

function repositoryReport(options = {}) {
  const past = options.past ?? [];
  const present = options.present ?? [];
  return {
    reportYear: options.reportYear ?? 2026,
    asOf: options.asOf ?? AS_OF,
    examined: options.examined ?? past.length + present.length + (options.betweenCount ?? 0),
    past,
    present,
    betweenCount: options.betweenCount ?? 0,
    excludedCounts: options.excludedCounts ?? {},
    repoStatus: options.repoStatus ?? 'complete',
    searchAllowlist: options.searchAllowlist ?? [
      ...new Set([...past, ...present].map((item) => item.fullName))
    ]
  };
}

function searchResult(options = {}) {
  return {
    files: options.files ?? [],
    searchStatus: options.searchStatus ?? 'complete',
    warnings: options.warnings ?? []
  };
}

function build(options = {}) {
  const repos = repositoryReport(options);
  const search = searchResult(options);
  return assembleReport({
    login: options.login ?? 'shara',
    repositoryReport: repos,
    searchResult: search,
    displayLimit: options.displayLimit ?? 10
  });
}

test('creates a personalized opening from the login, snapshot and edition year', () => {
  const result = build({
    login: 'winter-builder',
    reportYear: 2027,
    asOf: '2027-01-15T12:34:56.000Z'
  });

  assert.equal(
    result.story.opening,
    'On the fifteenth of January, three spirits came calling.\nBeing an account of the repositories of winter-builder,\nin the year 2027.'
  );
  assert.equal(result.asOf, '2027-01-15T12:34:56.000Z');
});

test('uses the designed zero, one and many dialogue for every complete ghost', () => {
  const cases = [
    {
      count: 0,
      past: 'The shelves are quiet.',
      present: 'All is quiet in the workshop.',
      future: 'No TODOs. No STUBs. Either remarkable discipline or excellent concealment.'
    },
    {
      count: 1,
      past: 'One volume rests on the shelf.',
      present: 'One lantern is lit.',
      future: 'One file awaits.'
    },
    {
      count: 2,
      past: 'The ledger remembers.',
      present: '2 repositories. One very busy lantern.',
      future: '2 files bear the mark.'
    }
  ];

  for (const { count, past, present, future } of cases) {
    const repositories = Array.from({ length: count }, (_, index) =>
      row(`shara/repo-${index}`, `2026-10-${String(20 - index).padStart(2, '0')}T00:00:00.000Z`)
    );
    const files = Array.from({ length: count }, (_, index) =>
      file('shara/code', `src/file-${index}.ts`)
    );
    const result = build({
      past: repositories,
      present: repositories,
      searchAllowlist: [...new Set([...repositories.map((item) => item.fullName), 'shara/code'])],
      files
    });

    assert.equal(result.story.ghosts.past, past);
    assert.equal(result.story.ghosts.present, present);
    assert.equal(result.story.ghosts.future, future);
    assert.equal(result.ghosts.future.total, count);
  }
});

test('unavailable sections have unknown totals and never use zero-result dialogue', () => {
  const result = build({
    repoStatus: 'unavailable',
    searchStatus: 'unavailable',
    searchAllowlist: [],
    examined: 0,
    betweenCount: 0
  });

  assert.equal(result.ghosts.past.total, null);
  assert.equal(result.ghosts.present.total, null);
  assert.equal(result.ghosts.future.total, null);
  assert.equal(result.betweenCount, null);
  assert.equal(result.examined, null);
  assert.equal(result.excludedCounts, null);
  assert.equal(result.story.ghosts.past, 'A page is missing from the ledger.');
  assert.equal(result.story.ghosts.present, 'A page is missing from the ledger.');
  assert.equal(result.story.ghosts.future, 'A page is missing from the ledger.');
  assert.equal(result.christmasMorning.action, null);
  assert.equal(result.story.christmasMorning.alternative, 'Another reading is waiting.');
});

test('partial sections retain verified lower bounds and honest incomplete dialogue', () => {
  const result = build({
    repoStatus: 'partial',
    searchStatus: 'partial',
    past: [row('shara/quiet', '2026-10-01T00:00:00.000Z')],
    present: [],
    searchAllowlist: ['shara/quiet'],
    files: [],
    betweenCount: 3,
    examined: 4
  });

  assert.equal(result.ghosts.past.total, 1);
  assert.equal(result.ghosts.past.isLowerBound, true);
  assert.equal(result.ghosts.present.total, 0);
  assert.equal(result.ghosts.future.total, 0);
  assert.equal(result.betweenCount, 3);
  assert.equal(result.ghosts.past.status, 'partial');
  assert.equal(result.story.ghosts.past, 'A page is missing from the ledger.');
  assert.equal(result.story.ghosts.present, 'A page is missing from the ledger.');
  assert.equal(result.story.ghosts.future, 'A page is missing from the ledger.');
  assert.ok(result.warnings.includes('Repository totals are lower bounds.'));
  assert.ok(result.warnings.includes('Marker file totals are lower bounds.'));
});

test('partial marker search with zero confirmed matches cannot use completed-zero dialogue', () => {
  const result = build({
    repoStatus: 'complete',
    searchStatus: 'partial',
    searchAllowlist: [],
    files: []
  });

  assert.equal(result.ghosts.future.total, 0);
  assert.equal(result.ghosts.future.status, 'partial');
  assert.equal(result.story.ghosts.future, 'A page is missing from the ledger.');
  assert.notEqual(
    result.story.ghosts.future,
    'No TODOs. No STUBs. Either remarkable discipline or excellent concealment.'
  );
});

test('partial repository pagination makes marker results partial while preserving verified files', () => {
  const result = build({
    repoStatus: 'partial',
    searchStatus: 'complete',
    past: [],
    present: [row('shara/current', '2026-12-14T00:00:00.000Z')],
    searchAllowlist: ['shara/current', 'shara/quiet'],
    files: [file('shara/quiet', 'src/waiting.ts')],
    examined: 1
  });

  assert.equal(result.ghosts.present.total, 1);
  assert.equal(result.ghosts.future.total, 1);
  assert.equal(result.ghosts.future.status, 'partial');
  assert.equal(result.ghosts.future.rows[0].fullName, 'shara/quiet');
  assert.equal(result.christmasMorning.action.fullName, 'shara/quiet');
});

test('caps displayed rows without changing totals and reports truncation', () => {
  const repos = Array.from({ length: 12 }, (_, index) =>
    row(`shara/repo-${String(index).padStart(2, '0')}`, '2026-10-01T00:00:00.000Z')
  );
  const files = Array.from({ length: 12 }, (_, index) =>
    file('shara/code', `src/file-${String(index).padStart(2, '0')}.ts`)
  );
  const result = build({
    past: repos,
    present: repos,
    searchAllowlist: ['shara/code', ...repos.map((item) => item.fullName)],
    files
  });

  assert.equal(result.ghosts.past.total, 12);
  assert.equal(result.ghosts.past.rows.length, 10);
  assert.equal(result.ghosts.past.truncated, true);
  assert.equal(result.ghosts.present.total, 12);
  assert.equal(result.ghosts.future.total, 12);
  assert.equal(result.ghosts.future.rows.length, 10);
  assert.equal(result.ghosts.future.truncated, true);
});

test('Christmas Morning links to the first verified file sorted by repo then path', () => {
  const files = [
    file('shara/z-repo', 'src/a.ts'),
    file('shara/a-repo', 'src/z.ts'),
    file('shara/a-repo', 'src/a.ts')
  ];
  const result = build({
    searchAllowlist: ['shara/z-repo', 'shara/a-repo'],
    files
  });

  assert.deepEqual(result.christmasMorning.action, {
    label: 'Return to the work',
    fullName: 'shara/a-repo',
    path: 'src/a.ts',
    href: 'https://github.com/shara/a-repo/blob/abc123/src/a.ts'
  });
  assert.equal(result.story.christmasMorning.headline, 'The future is not yet written.');
  assert.equal(result.story.christmasMorning.closing, 'God bless us, every commit.');
});

test('Christmas Morning omits unsafe, unallowlisted and invalid marker links', () => {
  const result = build({
    searchAllowlist: ['shara/allowed'],
    files: [
      file('shara/excluded', 'src/ignored.ts'),
      file('shara/allowed', 'src/unsafe.ts', 'TODO', { url: 'https://evil.example/x' }),
      file('shara/allowed', 'src/invalid.ts', 'TBD')
    ]
  });

  assert.equal(result.ghosts.future.total, 0);
  assert.equal(result.christmasMorning.action, null);
  assert.equal(result.story.christmasMorning.alternative, 'Another reading is waiting.');
});

test('keeps the eligible search allowlist independent from activity dates', async () => {
  const input = [
    repository('shara/old', '2025-12-15T00:00:00.000Z'),
    repository('shara/between', '2026-11-01T00:00:00.000Z'),
    repository('shara/current', '2026-12-14T00:00:00.000Z'),
    repository('shara/fork', '2026-12-14T00:00:00.000Z', { fork: true }),
    repository('shara/archive', '2026-12-14T00:00:00.000Z', { archived: true })
  ];
  const fetchImpl = async () => ({
    ok: true,
    status: 200,
    async json() {
      return input;
    }
  });
  const report = await getRepositoryReport('shara', { reportYear: 2026, fetchImpl });
  const model = assembleReport({
    login: 'shara',
    repositoryReport: report,
    searchResult: searchResult()
  });

  assert.deepEqual(model.searchAllowlist, ['shara/between', 'shara/current', 'shara/old']);
  assert.deepEqual(
    model.ghosts.present.rows.map((item) => item.fullName),
    ['shara/current']
  );
  assert.equal(model.betweenCount, 1);
  assert.deepEqual(model.ghosts.past.rows, []);
});

test('keeps report output deterministic and does not mutate fixture inputs', () => {
  const input = {
    login: 'shara',
    repositoryReport: repositoryReport({
      past: [row('shara/past', '2026-10-01T00:00:00.000Z')],
      searchAllowlist: ['shara/past', 'shara/code']
    }),
    searchResult: searchResult({
      files: [file('shara/code', 'src/todo.ts'), file('shara/code', 'src/todo.ts', 'STUB')]
    })
  };
  const before = structuredClone(input);

  const first = assembleReport(input);
  const second = assembleReport(input);

  assert.deepEqual(first, second);
  assert.deepEqual(input, before);
  assert.equal(first.ghosts.future.total, 1);
  assert.equal(first.ghosts.future.rows[0].marker, 'TODO');
});

test('does not expose ineligible repositories even if malformed rows are supplied', () => {
  const result = build({
    examined: 1,
    past: [
      row('shara/eligible', '2026-10-01T00:00:00.000Z'),
      { ...row('shara/fork', '2026-10-01T00:00:00.000Z'), fork: true },
      row('other/not-owned', '2026-10-01T00:00:00.000Z')
    ],
    searchAllowlist: ['shara/eligible']
  });

  assert.deepEqual(
    result.ghosts.past.rows.map((item) => item.fullName),
    ['shara/eligible']
  );
  assert.equal(result.ghosts.past.total, 1);
});

test('invalid statuses, missing allowlist, unreconciled totals and excessive limits fail explicitly', () => {
  assert.throws(() => build({ repoStatus: 'unknown' }), /repoStatus/);
  assert.throws(() => build({ searchStatus: 'unknown' }), /searchStatus/);
  assert.throws(() => build({ displayLimit: 11 }), /displayLimit/);
  const missingAllowlist = repositoryReport();
  delete missingAllowlist.searchAllowlist;
  assert.throws(
    () =>
      assembleReport({
        login: 'shara',
        repositoryReport: missingAllowlist,
        searchResult: searchResult()
      }),
    /allowlist/
  );
  const missingRows = repositoryReport();
  delete missingRows.past;
  assert.throws(
    () =>
      assembleReport({
        login: 'shara',
        repositoryReport: missingRows,
        searchResult: searchResult()
      }),
    /rows are required/
  );
  assert.throws(
    () =>
      assembleReport({
        login: 'shara',
        repositoryReport: repositoryReport(),
        searchResult: { searchStatus: 'complete' }
      }),
    /Marker files are required/
  );
  assert.throws(
    () => build({ examined: 10, present: [row('shara/repo', AS_OF)] }),
    /totals do not reconcile/
  );
  assert.throws(
    () =>
      assembleReport({
        login: 'shara',
        repositoryReport: repositoryReport({ reportYear: 2027, asOf: AS_OF }),
        searchResult: searchResult()
      }),
    /later than the UTC snapshot year/
  );
});
