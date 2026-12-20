const DAY_MS = 24 * 60 * 60 * 1000;

const EXCLUSION_REASONS = [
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

function emptyExcludedCounts(initial = {}) {
  return Object.fromEntries(
    EXCLUSION_REASONS.map(reason => [reason, initial[reason] || 0])
  );
}

function parseInstant(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.getTime();
  }
  if (typeof value !== 'string' || value.length === 0) {
    return null;
  }
  const instant = Date.parse(value);
  return Number.isNaN(instant) ? null : instant;
}

function clampAsOf(asOf, reportYear) {
  const asOfMs = parseInstant(asOf);
  if (asOfMs === null) {
    throw new TypeError('asOf must be a valid UTC instant.');
  }

  const endOfYearMs = Date.UTC(reportYear + 1, 0, 1) - 1;
  return new Date(Math.min(asOfMs, endOfYearMs));
}

function exclusionReason(repository, login) {
  if (!repository || typeof repository !== 'object' || Array.isArray(repository)) {
    return 'invalidRepository';
  }
  if (repository.private !== false) {
    return repository.private === true ? 'private' : 'notPublic';
  }
  if (repository.owner?.login !== login) {
    return 'notOwned';
  }
  if (repository.fork !== false) {
    return repository.fork === true ? 'fork' : 'invalidRepository';
  }
  if (repository.archived !== false) {
    return repository.archived === true ? 'archived' : 'invalidRepository';
  }

  const ownerLogin = repository.owner?.login;
  const fullName = repository.fullName ?? repository.full_name;
  const urlValue = repository.url ?? repository.html_url;
  if (
    typeof ownerLogin !== 'string' ||
    typeof fullName !== 'string' ||
    typeof urlValue !== 'string'
  ) {
    return 'invalidRepository';
  }

  const [fullNameOwner, repositoryName, ...extraParts] = fullName.split('/');
  if (fullNameOwner !== ownerLogin || !repositoryName || extraParts.length > 0) {
    return 'invalidRepository';
  }

  try {
    const url = new URL(urlValue);
    const pathParts = url.pathname.split('/').filter(Boolean).map(decodeURIComponent);
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'github.com' ||
      pathParts.length !== 2 ||
      pathParts[0] !== fullNameOwner ||
      pathParts[1] !== repositoryName
    ) {
      return 'invalidRepository';
    }
    return null;
  } catch {
    return 'invalidRepository';
  }
}

function compareFullName(left, right) {
  if (left.fullName < right.fullName) {
    return -1;
  }
  if (left.fullName > right.fullName) {
    return 1;
  }
  return 0;
}

function compareNewestFirst(left, right) {
  const timeDifference = Date.parse(right.pushedAt) - Date.parse(left.pushedAt);
  return timeDifference || compareFullName(left, right);
}

function classifyRepos(retrieval, { reportYear = 2026, login } = {}) {
  if (!Number.isInteger(reportYear) || reportYear < 1000 || reportYear > 9998) {
    throw new TypeError('reportYear must be an integer from 1000 through 9998.');
  }
  if (typeof login !== 'string' || login.length === 0) {
    throw new TypeError('A GitHub login is required for repository classification.');
  }

  const input = Array.isArray(retrieval) ? { repositories: retrieval } : retrieval;
  if (!input || !Array.isArray(input.repositories)) {
    throw new TypeError('Repository retrieval results are required.');
  }

  const asOf = clampAsOf(input.asOf ?? new Date(), reportYear);
  if (reportYear > asOf.getUTCFullYear()) {
    throw new RangeError('reportYear cannot be later than the UTC year of the report snapshot.');
  }
  const asOfMs = asOf.getTime();
  const excludedCounts = emptyExcludedCounts(input.excludedCounts);
  const past = [];
  const present = [];
  let betweenCount = 0;
  let uniqueExamined = 0;
  const seen = new Set();

  for (const repository of input.repositories) {
    const key = repository?.id ?? repository?.full_name ?? repository?.fullName;
    if (key !== undefined && seen.has(key)) {
      continue;
    }
    if (key !== undefined) {
      seen.add(key);
    }
    uniqueExamined += 1;

    const reason = exclusionReason(repository, login);
    if (reason) {
      excludedCounts[reason] += 1;
      continue;
    }

    const pushedAt = repository.pushedAt ?? repository.pushed_at;
    const pushedAtMs = parseInstant(pushedAt);
    if (pushedAt === null || pushedAt === undefined || pushedAt === '') {
      excludedCounts.missingPushDate += 1;
      continue;
    }
    if (pushedAtMs === null) {
      excludedCounts.invalidPushDate += 1;
      continue;
    }
    if (pushedAtMs > asOfMs) {
      excludedCounts.futurePush += 1;
      continue;
    }
    if (new Date(pushedAtMs).getUTCFullYear() < reportYear) {
      excludedCounts.priorYear += 1;
      continue;
    }
    if (new Date(pushedAtMs).getUTCFullYear() > reportYear) {
      excludedCounts.futurePush += 1;
      continue;
    }

    const daysSincePush = Math.floor((asOfMs - pushedAtMs) / DAY_MS);
    const row = {
      fullName: repository.fullName ?? repository.full_name,
      pushedAt: new Date(pushedAtMs).toISOString(),
      url: repository.url ?? repository.html_url,
      fork: false,
      archived: false
    };

    if (daysSincePush <= 30) {
      present.push(row);
    } else if (daysSincePush <= 60) {
      betweenCount += 1;
    } else {
      past.push(row);
    }
  }

  past.sort(compareNewestFirst);
  present.sort(compareNewestFirst);

  const excluded = EXCLUSION_REASONS.reduce(
    (total, reason) => total + excludedCounts[reason],
    0
  );
  const existingExcluded = EXCLUSION_REASONS.reduce(
    (total, reason) => total + (input.excludedCounts?.[reason] || 0),
    0
  );
  const examined = input.examined ?? uniqueExamined + existingExcluded;

  if (examined !== past.length + present.length + betweenCount + excluded) {
    throw new Error('Repository totals do not reconcile.');
  }

  return {
    reportYear,
    asOf: asOf.toISOString(),
    examined,
    past,
    present,
    betweenCount,
    excludedCounts,
    repoStatus: input.paginationStatus ?? 'complete'
  };
}

module.exports = { classifyRepos };
