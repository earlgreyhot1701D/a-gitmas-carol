const test = require('node:test');
const assert = require('node:assert/strict');
const { markerForLine, filterMatches } = require('../src/matches');
const { scanStubs } = require('../src/scanStubs');

function searchItem(fullName, path, fragment, options = {}) {
  const [owner, repo] = fullName.split('/');
  const marker = /TODO|STUB/i.exec(fragment)?.[0] ?? '';
  return {
    path,
    html_url: `https://github.com/${owner}/${repo}/blob/abc123/${path}`,
    repository: {
      id: options.id ?? 1,
      full_name: fullName,
      owner: { login: options.ownerLogin ?? owner },
      private: options.private ?? false,
      fork: options.fork ?? false,
      archived: options.archived ?? false
    },
    text_matches: [
      {
        object_url: `https://api.github.com/repos/${fullName}/contents/${path}?ref=main`,
        object_type: 'FileContent',
        property: 'content',
        fragment,
        matches: [
          {
            text: marker,
            indices: [fragment.indexOf(marker), fragment.indexOf(marker) + marker.length]
          }
        ]
      }
    ]
  };
}

function listedRepository(fullName = 'owner/repo', id = 1, options = {}) {
  const [owner] = fullName.split('/');
  return {
    id,
    full_name: fullName,
    owner: { login: options.ownerLogin ?? owner },
    private: options.private ?? false,
    fork: options.fork ?? false,
    archived: options.archived ?? false
  };
}

function guardFragments(item) {
  Object.defineProperty(item, 'text_matches', {
    get() {
      throw new Error('Match fragments were read before eligibility was verified.');
    }
  });
  return item;
}

function searchResponse(items, options = {}) {
  return {
    ok: true,
    status: 200,
    async json() {
      return {
        total_count: options.total_count ?? items.length,
        incomplete_results: options.incomplete_results ?? false,
        items
      };
    }
  };
}

test('accepts only the approved conservative marker syntax', () => {
  assert.equal(markerForLine('// todo: fix in x.ts', 'src/x.ts'), 'TODO');
  assert.equal(markerForLine('# STUB', 'tool.py'), 'STUB');
  assert.equal(markerForLine('  /* TODO */', 'styles/x.css'), 'TODO');

  assert.equal(markerForLine('const text = "// TODO";', 'src/x.ts'), null);
  assert.equal(markerForLine('const x = 1; // TODO', 'src/x.ts'), null);
  assert.equal(markerForLine('// TODOish', 'src/x.ts'), null);
  assert.equal(markerForLine('// TODO', 'docs/x.ts'), null);
  assert.equal(markerForLine('// TODO', 'README.md'), null);
  assert.equal(markerForLine('// TODO', 'src/x.md'), null);
});

test('deduplicates repeated markers and both markers in one file', async () => {
  const item = searchItem('owner/repo', 'src/x.ts', '// TODO\n// STUB');
  const todoResponse = searchResponse([item, item]);
  const stubResponse = searchResponse([item]);
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    return calls === 1 ? todoResponse : stubResponse;
  };

  const result = await scanStubs('owner', ['owner/repo'], {
    repositories: [listedRepository()],
    fetchImpl
  });

  assert.equal(result.files.length, 1);
  assert.equal(result.files[0].marker, 'TODO');
  assert.equal(result.searchStatus, 'complete');
  assert.equal(result.calls, 2);
});

test('intersects private and excluded repositories out of the allowlist', () => {
  const privateItem = searchItem('owner/private', 'src/x.ts', '// TODO', { private: true });
  const forkItem = searchItem('owner/fork', 'src/x.ts', '// TODO');
  const result = filterMatches(
    [privateItem, forkItem],
    ['owner/public'],
    [listedRepository('owner/public')],
    'owner'
  );

  assert.deepEqual(result.files, []);
  assert.equal(result.incomplete, false);
});

test('requires public, owner, fork, path and allowlist gates before reading fragments', () => {
  const allowed = ['owner/public'];
  const listed = [listedRepository('owner/public', 77)];
  const invalidItems = [
    {
      item: guardFragments(
        searchItem('owner/public', 'src/private.ts', '// TODO', { private: true })
      ),
      partial: true
    },
    {
      item: guardFragments(searchItem('owner/public', 'src/fork.ts', '// TODO', { fork: true })),
      partial: true
    },
    {
      item: guardFragments(
        searchItem('owner/public', 'src/owner.ts', '// TODO', { ownerLogin: 'other' })
      ),
      partial: true
    },
    {
      item: guardFragments(searchItem('owner/public', 'src/id.ts', '// TODO', { id: 78 })),
      partial: true
    },
    {
      item: guardFragments(
        searchItem('owner/public', 'src/archive.ts', '// TODO', { archived: true })
      ),
      partial: true
    },
    {
      item: guardFragments(searchItem('owner/public', 'docs/readme.ts', '// TODO')),
      partial: false
    },
    {
      item: guardFragments(searchItem('owner/public', 'src/readme.md', '// TODO')),
      partial: false
    },
    { item: guardFragments(searchItem('owner/unlisted', 'src/x.ts', '// TODO')), partial: false }
  ];
  const missingVisibility = searchItem('owner/public', 'src/visibility.ts', '// TODO');
  delete missingVisibility.repository.private;
  invalidItems.push({ item: guardFragments(missingVisibility), partial: true });

  for (const { item, partial } of invalidItems) {
    const result = filterMatches([item], allowed, listed, 'owner');
    assert.deepEqual(result.files, []);
    assert.equal(result.incomplete, partial);
  }
});

test('joins an absent archive flag only to the same positive ID and full-name listing', () => {
  const item = searchItem('owner/public', 'src/work.ts', '// TODO', { id: 77 });
  delete item.repository.archived;

  const joined = filterMatches(
    [item],
    ['owner/public'],
    [listedRepository('owner/public', 77)],
    'owner'
  );
  assert.equal(joined.files.length, 1);
  assert.equal(joined.incomplete, false);
  assert.equal(Object.hasOwn(item.repository, 'archived'), false);

  const unverifiable = searchItem('owner/public', 'src/work.ts', '// TODO', { id: 78 });
  delete unverifiable.repository.archived;
  guardFragments(unverifiable);
  const rejected = filterMatches(
    [unverifiable],
    ['owner/public'],
    [listedRepository('owner/public', 77)],
    'owner'
  );
  assert.deepEqual(rejected.files, []);
  assert.equal(rejected.incomplete, true);

  const mismatchedName = searchItem('owner/public', 'src/work.ts', '// TODO', { id: 77 });
  delete mismatchedName.repository.archived;
  guardFragments(mismatchedName);
  const mismatchedNameResult = filterMatches(
    [mismatchedName],
    ['owner/public'],
    [listedRepository('owner/another', 77)],
    'owner'
  );
  assert.deepEqual(mismatchedNameResult.files, []);
  assert.equal(mismatchedNameResult.incomplete, true);

  const wrongOwnerListing = filterMatches(
    [item],
    ['owner/public'],
    [listedRepository('owner/public', 77, { ownerLogin: 'another' })],
    'owner'
  );
  assert.deepEqual(wrongOwnerListing.files, []);
  assert.equal(wrongOwnerListing.incomplete, true);

  const nonNumericId = searchItem('owner/public', 'src/work.ts', '// TODO', { id: '77' });
  delete nonNumericId.repository.archived;
  guardFragments(nonNumericId);
  const nonNumericIdResult = filterMatches(
    [nonNumericId],
    ['owner/public'],
    [listedRepository('owner/public', 77)],
    'owner'
  );
  assert.deepEqual(nonNumericIdResult.files, []);
  assert.equal(nonNumericIdResult.incomplete, true);

  const archivedListing = filterMatches(
    [item],
    ['owner/public'],
    [listedRepository('owner/public', 77, { archived: true })],
    'owner'
  );
  assert.deepEqual(archivedListing.files, []);
  assert.equal(archivedListing.incomplete, true);
});

test('ignores docs, examples, vendor, node_modules, dist and build paths', () => {
  const paths = [
    'docs/x.ts',
    'examples/x.ts',
    'vendor/x.ts',
    'node_modules/x.ts',
    'dist/x.ts',
    'build/x.ts'
  ];
  const items = paths.map((path) => searchItem('owner/repo', path, '// TODO'));
  const result = filterMatches(items, ['owner/repo'], [listedRepository()], 'owner');

  assert.equal(result.files.length, 0);
});

test('returns only a safe HTTPS GitHub link for the matching repository and path', () => {
  const item = searchItem('owner/repo', 'src/x.ts', '// TODO');
  item.html_url = 'https://evil.example/owner/repo/blob/abc/src/x.ts';
  const unsafe = filterMatches([item], ['owner/repo'], [listedRepository()], 'owner');
  assert.equal(unsafe.files.length, 0);

  item.html_url = 'https://github.com/owner/repo/blob/abc123/src/x.ts';
  const safe = filterMatches([item], ['owner/repo'], [listedRepository()], 'owner');
  assert.equal(safe.files.length, 1);
  assert.equal(safe.files[0].url, item.html_url);
});

test('skips both searches when the eligible allowlist is empty', async () => {
  let calls = 0;
  const result = await scanStubs('owner', [], {
    repositories: [],
    fetchImpl: async () => {
      calls += 1;
      throw new Error('must not be called');
    }
  });

  assert.equal(calls, 0);
  assert.equal(result.files.length, 0);
  assert.equal(result.searchStatus, 'complete');
});

test('marks partial when one marker search succeeds and one fails', async () => {
  let calls = 0;
  const result = await scanStubs('owner', ['owner/repo'], {
    repositories: [listedRepository()],
    fetchImpl: async () => {
      calls += 1;
      if (calls === 1) {
        return searchResponse([searchItem('owner/repo', 'src/x.ts', '// TODO')]);
      }
      throw new Error('timeout');
    }
  });

  assert.equal(result.calls, 2);
  assert.equal(result.files.length, 1);
  assert.equal(result.searchStatus, 'partial');
});

test('marks unavailable when both marker searches fail and never reads zero', async () => {
  const result = await scanStubs('owner', ['owner/repo'], {
    repositories: [listedRepository()],
    fetchImpl: async () => {
      throw new Error('timeout');
    }
  });

  assert.equal(result.calls, 2);
  assert.equal(result.files.length, 0);
  assert.equal(result.searchStatus, 'unavailable');
});

test('marks incomplete search results partial for omitted or missing fragments', async () => {
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    if (calls === 1) {
      return searchResponse([searchItem('owner/repo', 'src/x.ts', '// TODO')], {
        incomplete_results: true
      });
    }
    return searchResponse([]);
  };

  const result = await scanStubs('owner', ['owner/repo'], {
    repositories: [listedRepository()],
    fetchImpl
  });

  assert.equal(result.searchStatus, 'partial');
  assert.equal(result.calls, 2);
});

test('marks otherwise eligible archive-join mismatches partial without reading fragments', async () => {
  const valid = searchItem('owner/repo', 'src/verified.ts', '// TODO', { id: 1 });
  delete valid.repository.archived;
  const mismatch = searchItem('owner/repo', 'src/mismatched.ts', '// TODO', { id: 2 });
  delete mismatch.repository.archived;
  guardFragments(mismatch);
  let calls = 0;
  const result = await scanStubs('owner', ['owner/repo'], {
    repositories: [listedRepository('owner/repo', 1)],
    fetchImpl: async () => {
      calls += 1;
      return searchResponse(calls === 1 ? [valid, mismatch] : []);
    }
  });

  assert.equal(result.calls, 2);
  assert.equal(result.files.length, 1);
  assert.equal(result.files[0].path, 'src/verified.ts');
  assert.equal(result.searchStatus, 'partial');
});

test('caps marker searches at two calls of 100 hits and reports a capped result', async () => {
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    const items = Array.from({ length: 100 }, (_, index) =>
      searchItem('owner/repo', `src/file-${index}.ts`, '// TODO')
    );
    return searchResponse(items, { total_count: 101 });
  };

  const result = await scanStubs('owner', ['owner/repo'], {
    repositories: [listedRepository()],
    fetchImpl
  });

  assert.equal(calls, 2);
  assert.equal(result.calls, 2);
  assert.equal(result.files.length, 100);
  assert.equal(result.searchStatus, 'partial');
});
