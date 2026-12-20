const { safeGitHubUrl } = require('./matches');
const { buildStory } = require('./story');

const VALID_STATUSES = new Set(['complete', 'partial', 'unavailable']);
const REASONS = [
  'private',
  'notPublic',
  'notOwned',
  'fork',
  'archived',
  'invalidRepository',
  'missingPushDate',
  'invalidPushDate',
  'futurePush',
  'priorYear'
];

function compareText(left, right) {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

function requireStatus(value, field) {
  if (!VALID_STATUSES.has(value)) {
    throw new TypeError(`${field} must be complete, partial or unavailable.`);
  }
  return value;
}

function requireCount(value, field) {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new TypeError(`${field} must be a non-negative integer.`);
  }
  return value;
}

function safeAllowlist(repositoryReport) {
  const input = repositoryReport.searchAllowlist;
  if (!Array.isArray(input)) {
    throw new TypeError('A separate eligible repository search allowlist is required.');
  }
  return [...new Set(input.filter((value) => typeof value === 'string'))].sort(compareText);
}

function safeFile(file, allowlist) {
  if (
    !file ||
    typeof file.fullName !== 'string' ||
    typeof file.path !== 'string' ||
    !['TODO', 'STUB'].includes(file.marker) ||
    !allowlist.has(file.fullName.toLowerCase())
  ) {
    return null;
  }
  const url = safeGitHubUrl(file.fullName, file.path, file.url);
  if (!url) return null;
  return { fullName: file.fullName, path: file.path, url, marker: file.marker };
}

function safeFiles(files, allowlist) {
  const allowed = new Set(allowlist.map((fullName) => fullName.toLowerCase()));
  const byKey = new Map();
  for (const candidate of Array.isArray(files) ? files : []) {
    const file = safeFile(candidate, allowed);
    if (!file) continue;
    const key = `${file.fullName}\n${file.path}`;
    const existing = byKey.get(key);
    if (!existing || (existing.marker !== 'TODO' && file.marker === 'TODO')) {
      byKey.set(key, file);
    }
  }
  return [...byKey.values()].sort(
    (left, right) =>
      compareText(left.fullName, right.fullName) || compareText(left.path, right.path)
  );
}

function safeRepositoryRows(rows, allowlist) {
  const allowed = new Set(allowlist);
  return rows.filter((row) => {
    if (
      !row ||
      typeof row.fullName !== 'string' ||
      !allowed.has(row.fullName) ||
      row.fork === true ||
      row.archived === true ||
      row.private === true
    ) {
      return false;
    }
    try {
      const url = new URL(row.url);
      const [owner, repository, ...extra] = url.pathname.split('/').filter(Boolean);
      return (
        url.protocol === 'https:' &&
        url.hostname === 'github.com' &&
        url.username === '' &&
        url.password === '' &&
        url.port === '' &&
        url.search === '' &&
        url.hash === '' &&
        owner &&
        repository &&
        extra.length === 0 &&
        `${owner}/${repository}`.toLowerCase() === row.fullName.toLowerCase()
      );
    } catch {
      return false;
    }
  });
}

function section(total, rows, status, limit) {
  const displayed = rows.slice(0, limit);
  return {
    total,
    rows: displayed,
    displayed: displayed.length,
    truncated: total !== null && total > displayed.length,
    isLowerBound: status === 'partial',
    status
  };
}

function excludedCounts(input, status) {
  if (status === 'unavailable') return null;
  return Object.fromEntries(
    REASONS.map((reason) => [
      reason,
      input?.[reason] === undefined ? 0 : requireCount(input[reason], `excludedCounts.${reason}`)
    ])
  );
}

function assembleReport({ login, repositoryReport, searchResult, displayLimit = 10 }) {
  if (typeof login !== 'string' || login.length === 0) {
    throw new TypeError('A GitHub login is required.');
  }
  if (!repositoryReport || typeof repositoryReport !== 'object') {
    throw new TypeError('Repository report data is required.');
  }
  if (!searchResult || typeof searchResult !== 'object') {
    throw new TypeError('Marker search result data is required.');
  }
  if (!Number.isInteger(displayLimit) || displayLimit < 0 || displayLimit > 10) {
    throw new RangeError('displayLimit must be an integer from 0 through 10.');
  }
  if (
    typeof repositoryReport.asOf !== 'string' ||
    Number.isNaN(Date.parse(repositoryReport.asOf))
  ) {
    throw new TypeError('A valid UTC snapshot is required.');
  }
  if (!Number.isInteger(repositoryReport.reportYear)) {
    throw new TypeError('A report year is required.');
  }
  if (repositoryReport.reportYear > new Date(repositoryReport.asOf).getUTCFullYear()) {
    throw new RangeError('Report year cannot be later than the UTC snapshot year.');
  }

  const repoStatus = requireStatus(repositoryReport.repoStatus, 'repoStatus');
  let searchStatus = requireStatus(searchResult.searchStatus, 'searchStatus');
  if (repoStatus === 'unavailable') searchStatus = 'unavailable';
  else if (repoStatus === 'partial' && searchStatus === 'complete') searchStatus = 'partial';

  const searchAllowlist = safeAllowlist(repositoryReport);
  if (
    repoStatus !== 'unavailable' &&
    (!Array.isArray(repositoryReport.past) || !Array.isArray(repositoryReport.present))
  ) {
    throw new TypeError(
      'Past and Present repository rows are required unless repository data is unavailable.'
    );
  }
  if (searchStatus !== 'unavailable' && !Array.isArray(searchResult.files)) {
    throw new TypeError('Marker files are required unless search data is unavailable.');
  }
  const knownRepoRows = {
    past: safeRepositoryRows(
      Array.isArray(repositoryReport.past) ? repositoryReport.past : [],
      searchAllowlist
    ),
    present: safeRepositoryRows(
      Array.isArray(repositoryReport.present) ? repositoryReport.present : [],
      searchAllowlist
    )
  };

  const repoSections = {};
  for (const [key, values] of Object.entries(knownRepoRows)) {
    const total =
      repoStatus === 'unavailable' ? null : requireCount(values.length, 'repository count');
    repoSections[key] = section(total, values, repoStatus, displayLimit);
  }

  const futureFiles =
    searchStatus === 'unavailable' ? [] : safeFiles(searchResult.files, searchAllowlist);
  const futureTotal =
    searchStatus === 'unavailable' ? null : requireCount(futureFiles.length, 'marker file count');
  const betweenCount =
    repoStatus === 'unavailable'
      ? null
      : requireCount(repositoryReport.betweenCount, 'betweenCount');
  const examined =
    repoStatus === 'unavailable' ? null : requireCount(repositoryReport.examined, 'examined');
  const exclusions = excludedCounts(repositoryReport.excludedCounts, repoStatus);
  if (repoStatus !== 'unavailable') {
    const excludedTotal = Object.values(exclusions).reduce((total, count) => total + count, 0);
    const reconciled =
      knownRepoRows.past.length + knownRepoRows.present.length + betweenCount + excludedTotal;
    if (examined !== reconciled) {
      throw new Error('Report repository totals do not reconcile.');
    }
  }
  const warnings = [
    ...new Set([
      ...(Array.isArray(repositoryReport.warnings) ? repositoryReport.warnings : []),
      ...(Array.isArray(searchResult.warnings) ? searchResult.warnings : []),
      ...(repoStatus === 'partial' ? ['Repository totals are lower bounds.'] : []),
      ...(searchStatus === 'partial' ? ['Marker file totals are lower bounds.'] : [])
    ])
  ];

  const model = {
    login,
    asOf: new Date(repositoryReport.asOf).toISOString(),
    year: repositoryReport.reportYear,
    examined,
    ghosts: {
      past: repoSections.past,
      present: repoSections.present,
      future: section(futureTotal, futureFiles, searchStatus, displayLimit)
    },
    betweenCount,
    excludedCounts: exclusions,
    repoStatus,
    searchStatus,
    searchAllowlist,
    warnings,
    christmasMorning: {
      action: futureFiles.length
        ? {
            label: 'Return to the work',
            fullName: futureFiles[0].fullName,
            path: futureFiles[0].path,
            href: futureFiles[0].url
          }
        : null
    }
  };

  return { ...model, story: buildStory(model) };
}

module.exports = { assembleReport };
