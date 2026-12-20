const PAGE_SIZE = 100;
const MAX_PAGES = 5;
const API_ROOT = 'https://api.github.com';

function assertLogin(login) {
  if (typeof login !== 'string' || !/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(login)) {
    throw new TypeError('A valid individual GitHub login is required.');
  }
}

function repositoryKey(repository, page, index) {
  if (!repository || typeof repository !== 'object') {
    return `page:${page}:item:${index}`;
  }
  if (typeof repository.id === 'number' || typeof repository.id === 'string') {
    return `id:${repository.id}`;
  }
  if (typeof repository.full_name === 'string') {
    return `name:${repository.full_name}`;
  }
  return `page:${page}:item:${index}`;
}

function emptyExcludedCounts() {
  return {
    private: 0,
    notPublic: 0,
    notOwned: 0,
    fork: 0,
    archived: 0,
    invalidRepository: 0
  };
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
  if (typeof repository.full_name !== 'string' || typeof repository.html_url !== 'string') {
    return 'invalidRepository';
  }
  return null;
}

function safeRequestError(error, signal) {
  if (signal?.aborted || error?.name === 'AbortError') {
    return new Error('GitHub repository request was aborted.', { cause: error });
  }
  return new Error('Unable to retrieve public repositories from GitHub.', { cause: error });
}

async function fetchRepos(login, { fetchImpl = globalThis.fetch, signal } = {}) {
  assertLogin(login);
  if (typeof fetchImpl !== 'function') {
    throw new TypeError('A fetch implementation is required.');
  }

  const asOf = new Date().toISOString();
  const repositories = [];
  const seen = new Set();
  const excludedCounts = emptyExcludedCounts();
  let examined = 0;
  let pagesFetched = 0;
  let paginationStatus = 'complete';

  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const url = new URL(`/users/${encodeURIComponent(login)}/repos`, API_ROOT);
    url.searchParams.set('per_page', String(PAGE_SIZE));
    url.searchParams.set('page', String(page));
    url.searchParams.set('type', 'owner');
    url.searchParams.set('sort', 'pushed');
    url.searchParams.set('direction', 'desc');

    let response;
    try {
      response = await fetchImpl(url, {
        headers: {
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28'
        },
        signal
      });
    } catch (error) {
      if (pagesFetched) {
        paginationStatus = 'partial';
        break;
      }
      throw safeRequestError(error, signal);
    }

    if (!response?.ok && pagesFetched) {
      paginationStatus = 'partial';
      break;
    }
    if (!response?.ok) {
      const status = Number.isInteger(response?.status) ? response.status : 0;
      throw new Error(`GitHub repository request failed (HTTP ${status}).`);
    }

    let items;
    try {
      items = await response.json();
    } catch (error) {
      if (pagesFetched) {
        paginationStatus = 'partial';
        break;
      }
      throw new Error('GitHub returned an unreadable repository response.', { cause: error });
    }
    if (!Array.isArray(items)) {
      if (pagesFetched) {
        paginationStatus = 'partial';
        break;
      }
      throw new Error('GitHub returned an invalid repository response.');
    }

    pagesFetched += 1;
    items.forEach((repository, index) => {
      const key = repositoryKey(repository, page, index);
      if (seen.has(key)) {
        return;
      }
      seen.add(key);
      examined += 1;

      const reason = exclusionReason(repository, login);
      if (reason) {
        excludedCounts[reason] += 1;
        return;
      }
      repositories.push({
        id: repository.id,
        full_name: repository.full_name,
        html_url: repository.html_url,
        owner: { login: repository.owner.login },
        private: false,
        fork: false,
        archived: false,
        pushed_at: repository.pushed_at
      });
    });

    if (items.length < PAGE_SIZE) {
      break;
    }
    if (page === MAX_PAGES) {
      paginationStatus = 'partial';
    }
  }

  return {
    repositories,
    examined,
    excludedCounts,
    pagesFetched,
    paginationStatus,
    asOf
  };
}

module.exports = { fetchRepos };
