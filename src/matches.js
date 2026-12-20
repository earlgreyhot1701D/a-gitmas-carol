const IGNORED_SEGMENTS = new Set(['docs', 'examples', 'vendor', 'node_modules', 'dist', 'build']);
const SUPPORTED_EXTENSIONS = new Set([
  'js',
  'jsx',
  'mjs',
  'cjs',
  'ts',
  'tsx',
  'java',
  'go',
  'rs',
  'css',
  'py',
  'rb',
  'sh'
]);

function isSupportedPath(path) {
  if (typeof path !== 'string' || isIgnoredPath(path)) return false;
  const dot = path.lastIndexOf('.');
  return dot >= 0 && SUPPORTED_EXTENSIONS.has(path.slice(dot + 1).toLowerCase());
}

function isIgnoredPath(path) {
  if (typeof path !== 'string') return true;
  const segments = path.toLowerCase().split(/[/\\]/);
  return segments.some((segment) => IGNORED_SEGMENTS.has(segment));
}

function markerForLine(line, path) {
  if (typeof line !== 'string' || typeof path !== 'string') return null;
  if (!isSupportedPath(path)) return null;

  const dot = path.lastIndexOf('.');
  const extension = dot >= 0 ? path.slice(dot + 1).toLowerCase() : '';
  const trimmed = line.replace(/^[\t ]*/, '');
  if (!trimmed || !/[\S]/.test(trimmed)) return null;

  let prefix;
  let block = false;
  if (['js', 'jsx', 'mjs', 'cjs', 'ts', 'tsx', 'java', 'go', 'rs'].includes(extension)) {
    if (trimmed.startsWith('//')) prefix = '//';
    else if (trimmed.startsWith('/*')) {
      prefix = '/*';
      block = true;
    }
  } else if (extension === 'css') {
    if (trimmed.startsWith('/*')) {
      prefix = '/*';
      block = true;
    }
  } else if (['py', 'rb', 'sh'].includes(extension)) {
    if (trimmed.startsWith('#')) prefix = '#';
  }
  if (!prefix) return null;

  const remainder = trimmed.slice(prefix.length).replace(/^[\t ]*/, '');
  const markerMatch = /^([Tt][Oo][Dd][Oo]|[Ss][Tt][Uu][Bb])(?=$|[\t :]|\/\*|\*\/)/.exec(remainder);
  if (!markerMatch) return null;

  const marker = markerMatch[1].toUpperCase();
  const afterMarker = remainder.slice(markerMatch[1].length);
  if (afterMarker && !/^[\t :]/.test(afterMarker) && !afterMarker.startsWith('*/')) {
    return null;
  }

  if (block && afterMarker && afterMarker.includes('*/')) {
    return marker;
  }
  if (block) return afterMarker === '' ? marker : /^[\t :]/.test(afterMarker) ? marker : null;
  return marker;
}

function safeGitHubUrl(fullName, path, candidateUrl) {
  try {
    const url = new URL(candidateUrl);
    const [owner, repo] = fullName.split('/');
    const parts = url.pathname.split('/').filter(Boolean).map(decodeURIComponent);
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'github.com' ||
      url.username !== '' ||
      url.password !== '' ||
      url.port !== '' ||
      url.search !== '' ||
      url.hash !== '' ||
      parts.length < 4 ||
      parts[0] !== owner ||
      parts[1] !== repo ||
      parts[2] !== 'blob'
    ) {
      return null;
    }
    const linkedPath = parts.slice(4).join('/');
    return linkedPath === path ? url.href : null;
  } catch {
    return null;
  }
}

function repositoryKey(id, fullName) {
  return `${id}\n${fullName.toLowerCase()}`;
}

function buildVerifiedRepositoryIndex(repositories, canonicalLogin) {
  const owner = canonicalLogin.toLowerCase();
  const index = new Map();
  for (const repository of repositories) {
    const fullName = repository?.full_name;
    const fullNameParts = typeof fullName === 'string' ? fullName.split('/') : [];
    const [fullNameOwner, repoName] = fullNameParts;
    if (
      !Number.isSafeInteger(repository?.id) ||
      repository.id <= 0 ||
      fullNameParts.length !== 2 ||
      !repoName ||
      typeof repository.owner?.login !== 'string' ||
      repository.owner.login.toLowerCase() !== owner ||
      fullNameOwner.toLowerCase() !== owner ||
      repository.private !== false ||
      repository.fork !== false ||
      repository.archived !== false
    ) {
      continue;
    }
    index.set(repositoryKey(repository.id, fullName), repository);
  }
  return index;
}

function filterMatches(items, allowlist, repositories, canonicalLogin) {
  const allowed = new Set(
    (allowlist instanceof Set ? [...allowlist] : allowlist)
      .filter((fullName) => typeof fullName === 'string')
      .map((fullName) => fullName.toLowerCase())
  );
  const verifiedRepositories = buildVerifiedRepositoryIndex(repositories, canonicalLogin);
  const canonicalOwner = canonicalLogin.toLowerCase();
  const byFile = new Map();
  let incomplete = false;

  for (const item of Array.isArray(items) ? items : []) {
    const repository = item?.repository;
    const fullName = repository?.full_name ?? item?.repository_full_name;
    const path = item?.path;
    if (typeof fullName !== 'string' || !allowed.has(fullName.toLowerCase())) continue;

    const fullNameParts = fullName.split('/');
    const [fullNameOwner, repoName] = fullNameParts;
    if (
      fullNameParts.length !== 2 ||
      !repoName ||
      fullNameOwner.toLowerCase() !== canonicalOwner ||
      typeof repository?.owner?.login !== 'string' ||
      repository.owner.login.toLowerCase() !== canonicalOwner
    ) {
      incomplete = true;
      continue;
    }
    if (repository.private !== false || repository.fork !== false) {
      incomplete = true;
      continue;
    }
    if (typeof path !== 'string') {
      incomplete = true;
      continue;
    }
    if (!isSupportedPath(path)) continue;
    if (!Number.isSafeInteger(repository.id) || repository.id <= 0) {
      incomplete = true;
      continue;
    }

    const listedRepository = verifiedRepositories.get(repositoryKey(repository.id, fullName));
    if (!listedRepository) {
      incomplete = true;
      continue;
    }
    if (Object.hasOwn(repository, 'archived')) {
      if (repository.archived !== false) {
        incomplete = true;
        continue;
      }
    } else if (listedRepository.archived !== false) {
      incomplete = true;
      continue;
    }

    const url = safeGitHubUrl(fullName, path, item?.html_url);
    if (!url) continue;

    let foundMarker = null;
    const textMatches = item?.text_matches;
    if (!Array.isArray(textMatches) || textMatches.length === 0) {
      incomplete = true;
      continue;
    }

    for (const textMatch of textMatches) {
      const fragment = textMatch?.fragment;
      if (typeof fragment !== 'string') {
        incomplete = true;
        continue;
      }
      for (const line of fragment.split(/\r?\n/)) {
        const marker = markerForLine(line, path);
        if (marker === 'TODO') {
          foundMarker = 'TODO';
          break;
        }
        if (marker === 'STUB' && foundMarker !== 'TODO') foundMarker = 'STUB';
      }
      if (foundMarker === 'TODO') break;
    }

    if (foundMarker) {
      const key = `${fullName.toLowerCase()}\n${path}`;
      if (!byFile.has(key)) {
        byFile.set(key, {
          fullName,
          path,
          url,
          marker: foundMarker
        });
      } else {
        const existing = byFile.get(key);
        if (existing.marker !== 'TODO' && foundMarker === 'TODO') existing.marker = 'TODO';
      }
    }
  }

  return {
    files: [...byFile.values()].sort((left, right) =>
      `${left.fullName}/${left.path}`.localeCompare(`${right.fullName}/${right.path}`)
    ),
    incomplete
  };
}

module.exports = { markerForLine, safeGitHubUrl, filterMatches, isIgnoredPath };
