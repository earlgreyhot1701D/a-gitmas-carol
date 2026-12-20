const API_ROOT = 'https://api.github.com';
const { filterMatches } = require('./matches');

function assertLogin(login) {
  if (typeof login !== 'string' || !/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(login)) {
    throw new TypeError('A valid individual GitHub login is required.');
  }
}

async function scanMarker(marker, login, allowlist, repositories, fetchImpl, signal) {
  const url = new URL('/search/code', API_ROOT);
  url.searchParams.set('q', `${marker} user:${login} in:file`);
  url.searchParams.set('per_page', '100');
  url.searchParams.set('page', '1');

  let response;
  try {
    response = await fetchImpl(url, {
      headers: {
        Accept: 'application/vnd.github.text-match+json',
        'X-GitHub-Api-Version': '2022-11-28'
      },
      signal
    });
  } catch (error) {
    if (signal?.aborted || error?.name === 'AbortError') {
      throw new Error('GitHub marker search was aborted.', { cause: error });
    }
    throw new Error('GitHub marker search could not complete.', { cause: error });
  }

  if (!response?.ok) {
    throw new Error(
      `GitHub marker search failed (HTTP ${Number.isInteger(response?.status) ? response.status : 0}).`
    );
  }

  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error('GitHub marker search returned unreadable data.');
  }
  if (!body || !Array.isArray(body.items)) {
    throw new Error('GitHub marker search returned invalid data.');
  }

  const filtered = filterMatches(body.items, allowlist, repositories, login);
  const incomplete =
    body.incomplete_results === true ||
    (typeof body.total_count === 'number' && body.total_count > 100) ||
    filtered.incomplete;

  return {
    items: filtered.files,
    incomplete
  };
}

async function scanStubs(
  login,
  allowlist,
  { repositories, fetchImpl = globalThis.fetch, signal } = {}
) {
  assertLogin(login);
  if (typeof fetchImpl !== 'function') {
    throw new TypeError('A fetch implementation is required.');
  }
  if (!Array.isArray(allowlist) && !(allowlist instanceof Set)) {
    throw new TypeError('A repository allowlist is required.');
  }
  if (!Array.isArray(repositories)) {
    throw new TypeError('A request-local repository listing is required.');
  }

  const allowed = allowlist instanceof Set ? [...allowlist] : allowlist;
  if (allowed.length === 0) {
    return {
      files: [],
      searchStatus: 'complete',
      warnings: ['No eligible public repositories; marker search skipped.']
    };
  }

  const results = [];
  const failures = [];
  let incomplete = false;
  let calls = 0;

  for (const marker of ['TODO', 'STUB']) {
    if (signal?.aborted) {
      failures.push(marker);
      continue;
    }
    calls += 1;
    try {
      const result = await scanMarker(marker, login, allowed, repositories, fetchImpl, signal);
      results.push(...result.items);
      incomplete ||= result.incomplete;
    } catch {
      failures.push(marker);
    }
  }

  const byFile = new Map();
  for (const file of results) {
    const key = `${file.fullName.toLowerCase()}\n${file.path}`;
    const existing = byFile.get(key);
    if (!existing) {
      byFile.set(key, file);
    } else if (existing.marker !== 'TODO' && file.marker === 'TODO') {
      existing.marker = 'TODO';
    }
  }

  const files = [...byFile.values()].sort((left, right) =>
    `${left.fullName}/${left.path}`.localeCompare(`${right.fullName}/${right.path}`)
  );

  let searchStatus;
  if (failures.length === 2) searchStatus = 'unavailable';
  else if (failures.length === 1 || incomplete) searchStatus = 'partial';
  else searchStatus = 'complete';

  const warnings = [];
  if (failures.length) {
    warnings.push(`One or more marker searches unavailable: ${failures.join(', ')}.`);
  }
  if (incomplete) warnings.push('Marker search may omit results; report status is partial.');

  return { files, searchStatus, warnings, calls };
}

module.exports = { scanStubs };
